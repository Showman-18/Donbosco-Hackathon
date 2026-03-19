const crypto = require('crypto');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const db = {
    otpSessions: new Map(),
    users: new Map(),
    sessions: new Map(),
    docs: new Map(),
    consents: new Map(),
};

const institutionRegistry = {
    'bank-of-bharat': {
        name: 'Bank of Bharat',
        key: 'INST_BOB_KEY_2026',
        verified: true,
    },
    'national-skill-mission': {
        name: 'National Skill Mission',
        key: 'INST_NSM_KEY_2026',
        verified: true,
    },
    'city-health-grid': {
        name: 'City Health Grid',
        key: 'INST_CHG_KEY_2026',
        verified: true,
    },
};

const boardCatalog = {
    SSC: { issuer: 'State Secondary Board', template: '10th Marksheet' },
    HSC: { issuer: 'State Higher Secondary Board', template: '12th Marksheet' },
};

function nowIso() {
    return new Date().toISOString();
}

function id(prefix) {
    return `${prefix}_${crypto.randomUUID()}`;
}

function hash(value) {
    return crypto.createHash('sha256').update(value).digest('hex');
}

function getCipherKey() {
    const raw = process.env.VAULT_MASTER_KEY || 'donbosco-hackathon-dev-master-key';
    return crypto.createHash('sha256').update(raw).digest();
}

function encryptPayload(payload) {
    const iv = crypto.randomBytes(12);
    const key = getCipherKey();
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
    const encoded = Buffer.concat([
        cipher.update(JSON.stringify(payload), 'utf8'),
        cipher.final(),
    ]);
    const tag = cipher.getAuthTag();
    return {
        iv: iv.toString('base64'),
        tag: tag.toString('base64'),
        data: encoded.toString('base64'),
    };
}

function decryptPayload(encrypted) {
    const key = getCipherKey();
    const decipher = crypto.createDecipheriv(
        'aes-256-gcm',
        key,
        Buffer.from(encrypted.iv, 'base64'),
    );
    decipher.setAuthTag(Buffer.from(encrypted.tag, 'base64'));
    const decoded = Buffer.concat([
        decipher.update(Buffer.from(encrypted.data, 'base64')),
        decipher.final(),
    ]);
    return JSON.parse(decoded.toString('utf8'));
}

function sanitizePhone(phone) {
    return String(phone || '').replace(/\D/g, '').slice(-10);
}

function isValidAadhaar(value) {
    return /^\d{12}$/.test(value) && !String(value).startsWith('0');
}

function authUser(req, res, next) {
    const bearer = req.headers.authorization || '';
    const token = bearer.startsWith('Bearer ') ? bearer.slice(7) : null;
    if (!token || !db.sessions.has(token)) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    const userId = db.sessions.get(token);
    const user = db.users.get(userId);
    if (!user) {
        return res.status(401).json({ error: 'Invalid session' });
    }
    req.user = user;
    req.token = token;
    return next();
}

function authInstitution(req, res, next) {
    const institutionId = String(req.headers['x-institution-id'] || '');
    const key = String(req.headers['x-institution-key'] || '');
    const institution = institutionRegistry[institutionId];
    if (!institution || !institution.verified || key !== institution.key) {
        return res.status(401).json({ error: 'Institution verification failed' });
    }
    req.institution = { institutionId, name: institution.name };
    return next();
}

app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: nowIso() });
});

app.post('/api/auth/register-request', (req, res) => {
    const { phone, pin } = req.body || {};
    const normalizedPhone = sanitizePhone(phone);
    if (normalizedPhone.length !== 10) {
        return res.status(400).json({ error: 'Enter a valid 10 digit phone number' });
    }
    if (!/^\d{4,6}$/.test(String(pin || ''))) {
        return res.status(400).json({ error: 'PIN must be 4 to 6 digits' });
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    const otpSessionId = id('otp');
    db.otpSessions.set(otpSessionId, {
        otp,
        phone: normalizedPhone,
        pinHash: hash(String(pin)),
        expiresAt: Date.now() + 5 * 60 * 1000,
    });

    return res.json({
        otpSessionId,
        otpHint: otp,
        message: 'OTP generated for demo. Use otpHint to verify in this MVP.',
    });
});

app.post('/api/auth/verify-otp', (req, res) => {
    const { otpSessionId, otp } = req.body || {};
    const session = db.otpSessions.get(String(otpSessionId || ''));
    if (!session) {
        return res.status(400).json({ error: 'Invalid OTP session' });
    }
    if (session.expiresAt < Date.now()) {
        db.otpSessions.delete(String(otpSessionId));
        return res.status(400).json({ error: 'OTP expired' });
    }
    if (String(otp) !== session.otp) {
        return res.status(400).json({ error: 'Incorrect OTP' });
    }

    const userId = id('user');
    const user = {
        userId,
        phone: session.phone,
        pinHash: session.pinHash,
        aadhaarVerified: false,
        aadhaarLast4: null,
        profile: {
            identity: null,
            education: {},
            healthcare: {},
            finance: {},
            employment: {},
        },
        createdAt: nowIso(),
    };
    db.users.set(userId, user);
    db.otpSessions.delete(String(otpSessionId));

    const token = id('token');
    db.sessions.set(token, userId);

    return res.json({ token, userId, phone: user.phone, aadhaarVerified: false });
});

app.post('/api/identity/aadhaar/verify', authUser, (req, res) => {
    const { aadhaarNumber, fullName, dob } = req.body || {};
    if (!isValidAadhaar(String(aadhaarNumber || ''))) {
        return res.status(400).json({ error: 'Invalid Aadhaar format' });
    }
    if (!String(fullName || '').trim()) {
        return res.status(400).json({ error: 'Full name is required' });
    }
    if (!String(dob || '').trim()) {
        return res.status(400).json({ error: 'Date of birth is required' });
    }

    req.user.aadhaarVerified = true;
    req.user.aadhaarLast4 = String(aadhaarNumber).slice(-4);
    req.user.profile.identity = {
        fullName: String(fullName).trim(),
        dob,
        aadhaarLast4: req.user.aadhaarLast4,
        verifiedAt: nowIso(),
        source: 'UIDAI_AUTH_MOCK',
    };

    return res.json({
        status: 'verified',
        aadhaarLast4: req.user.aadhaarLast4,
        uidaiRef: `UIDAI-${Date.now()}`,
    });
});

app.post('/api/vault/documents/upload', authUser, (req, res) => {
    const { category, title, payload } = req.body || {};
    if (!String(category || '').trim() || !String(title || '').trim()) {
        return res.status(400).json({ error: 'Category and title are required' });
    }
    if (!payload || typeof payload !== 'object') {
        return res.status(400).json({ error: 'Document payload must be a JSON object' });
    }

    const docId = id('doc');
    const encrypted = encryptPayload(payload);
    const stored = {
        docId,
        userId: req.user.userId,
        category,
        title,
        encrypted,
        issuedBy: 'Citizen Upload',
        digitallySigned: false,
        createdAt: nowIso(),
    };
    db.docs.set(docId, stored);

    return res.status(201).json({
        docId,
        category,
        title,
        createdAt: stored.createdAt,
    });
});

app.post('/api/vault/documents/fetch-board', authUser, async (req, res) => {
    const startedAt = Date.now();
    const { boardCode, documentType, seatNumber, year } = req.body || {};
    const board = boardCatalog[String(boardCode || '').toUpperCase()];

    if (!board) {
        return res.status(400).json({ error: 'Unsupported board. Use SSC or HSC.' });
    }
    if (!String(seatNumber || '').trim()) {
        return res.status(400).json({ error: 'Seat number is required' });
    }
    if (!/^\d{4}$/.test(String(year || ''))) {
        return res.status(400).json({ error: 'Year must be YYYY' });
    }

    await new Promise((resolve) => setTimeout(resolve, 850));

    const marksheet = {
        boardCode: String(boardCode).toUpperCase(),
        documentType,
        seatNumber,
        year: String(year),
        result: 'PASS',
        percentile: 89.3,
        issuedAt: nowIso(),
        issuerSignature: hash(`${board.issuer}:${seatNumber}:${year}:${Date.now()}`),
    };

    const docId = id('doc');
    const stored = {
        docId,
        userId: req.user.userId,
        category: 'Education',
        title: `${board.template} (${year})`,
        encrypted: encryptPayload(marksheet),
        issuedBy: board.issuer,
        digitallySigned: true,
        createdAt: nowIso(),
    };

    db.docs.set(docId, stored);

    const elapsedMs = Date.now() - startedAt;
    return res.status(201).json({
        docId,
        title: stored.title,
        issuedBy: stored.issuedBy,
        digitallySigned: true,
        processingMs: elapsedMs,
        sla: elapsedMs < 5000 ? 'under_5_seconds' : 'breached',
    });
});

app.get('/api/vault/documents', authUser, (req, res) => {
    const items = [];
    for (const doc of db.docs.values()) {
        if (doc.userId === req.user.userId) {
            items.push({
                docId: doc.docId,
                category: doc.category,
                title: doc.title,
                issuedBy: doc.issuedBy,
                digitallySigned: doc.digitallySigned,
                createdAt: doc.createdAt,
            });
        }
    }
    items.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
    return res.json({ count: items.length, items });
});

app.get('/api/vault/documents/:docId', authUser, (req, res) => {
    const doc = db.docs.get(String(req.params.docId || ''));
    if (!doc || doc.userId !== req.user.userId) {
        return res.status(404).json({ error: 'Document not found' });
    }
    const payload = decryptPayload(doc.encrypted);
    return res.json({
        docId: doc.docId,
        title: doc.title,
        category: doc.category,
        payload,
        issuedBy: doc.issuedBy,
        digitallySigned: doc.digitallySigned,
        createdAt: doc.createdAt,
    });
});

app.post('/api/consents/grant', authUser, (req, res) => {
    const { institutionId, purpose, fields, expiresInMinutes } = req.body || {};
    if (!institutionRegistry[institutionId]?.verified) {
        return res.status(400).json({ error: 'Institution is not verified' });
    }
    if (!Array.isArray(fields) || fields.length === 0) {
        return res.status(400).json({ error: 'Provide at least one field in consent' });
    }

    const consentId = id('consent');
    const expiresAt = new Date(
        Date.now() + Math.max(1, Number(expiresInMinutes || 30)) * 60 * 1000,
    ).toISOString();

    const consent = {
        consentId,
        userId: req.user.userId,
        institutionId,
        purpose: String(purpose || 'Not specified'),
        fields: fields.map((item) => String(item)),
        active: true,
        createdAt: nowIso(),
        expiresAt,
    };

    db.consents.set(consentId, consent);
    return res.status(201).json(consent);
});

app.get('/api/consents', authUser, (req, res) => {
    const data = [];
    for (const consent of db.consents.values()) {
        if (consent.userId === req.user.userId) {
            data.push(consent);
        }
    }
    data.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
    return res.json({ count: data.length, items: data });
});

app.post('/api/institutions/query', authInstitution, (req, res) => {
    const startedAt = Date.now();
    const { userId, consentId, requestedFields } = req.body || {};
    const consent = db.consents.get(String(consentId || ''));

    if (!consent || !consent.active) {
        return res.status(404).json({ error: 'Consent not found or inactive' });
    }
    if (consent.institutionId !== req.institution.institutionId) {
        return res.status(403).json({ error: 'Consent not granted to this institution' });
    }
    if (consent.userId !== userId) {
        return res.status(403).json({ error: 'Consent does not belong to the user' });
    }
    if (new Date(consent.expiresAt).getTime() <= Date.now()) {
        return res.status(403).json({ error: 'Consent expired' });
    }

    const askFields = Array.isArray(requestedFields)
        ? requestedFields.map((item) => String(item))
        : [];
    if (askFields.length === 0) {
        return res.status(400).json({ error: 'requestedFields cannot be empty' });
    }

    const user = db.users.get(userId);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    const allowed = new Set(consent.fields);
    const denied = askFields.filter((field) => !allowed.has(field));
    if (denied.length > 0) {
        return res.status(403).json({
            error: 'Requested data exceeds user consent',
            denied,
        });
    }

    const docCount = Array.from(db.docs.values()).filter(
        (doc) => doc.userId === user.userId,
    ).length;

    const dataMap = {
        identity_full_name: user.profile.identity?.fullName || null,
        identity_aadhaar_last4: user.aadhaarLast4,
        identity_dob: user.profile.identity?.dob || null,
        education_doc_count: docCount,
        account_phone_last4: user.phone.slice(-4),
    };

    const responseData = {};
    for (const field of askFields) {
        responseData[field] = Object.prototype.hasOwnProperty.call(dataMap, field)
            ? dataMap[field]
            : null;
    }

    return res.json({
        institution: req.institution,
        userId,
        consentId,
        purpose: consent.purpose,
        data: responseData,
        processingMs: Date.now() - startedAt,
    });
});

app.get('/api/institutions/registry', (_req, res) => {
    const items = Object.entries(institutionRegistry).map(([institutionId, value]) => ({
        institutionId,
        name: value.name,
        verified: value.verified,
    }));
    res.json({ items });
});

app.get('/', (_req, res) => {
    res.json({
        app: 'Consent-driven federated middleware API',
        docs: {
            health: 'GET /api/health',
            authStart: 'POST /api/auth/register-request',
            authVerify: 'POST /api/auth/verify-otp',
            aadhaar: 'POST /api/identity/aadhaar/verify',
            upload: 'POST /api/vault/documents/upload',
            fetchMarksheet: 'POST /api/vault/documents/fetch-board',
            consentGrant: 'POST /api/consents/grant',
            institutionQuery: 'POST /api/institutions/query',
        },
    });
});

app.listen(PORT, () => {
    console.log(`API server running on http://localhost:${PORT}`);
});
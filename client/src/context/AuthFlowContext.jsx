import { createContext, useContext, useMemo, useState } from 'react'
import { normalizePhone, readPinStore, writePinStore } from '../auth/demoAuthStore'

const VAULT_KEY = 'demo_vault_v1'
const CONSENT_KEY = 'demo_consents_v1'
const DOC_VISIT_KEY = 'demo_doc_visits_v1'
const ORG_REQUESTS_KEY = 'demo_org_requests_v1'
const ORG_ACCOUNTS_KEY = 'demo_org_accounts_v1'
const USER_PROFILE_KEY = 'demo_user_profiles_v1'

function readVaultStore() {
  try { return JSON.parse(localStorage.getItem(VAULT_KEY) || '{}') } catch { return {} }
}
function writeVaultStore(v) { localStorage.setItem(VAULT_KEY, JSON.stringify(v)) }

function readConsentStore() {
  try { return JSON.parse(localStorage.getItem(CONSENT_KEY) || '{}') } catch { return {} }
}
function writeConsentStore(v) { localStorage.setItem(CONSENT_KEY, JSON.stringify(v)) }

function readDocVisitStore() {
  try { return JSON.parse(localStorage.getItem(DOC_VISIT_KEY) || '{}') } catch { return {} }
}
function writeDocVisitStore(v) { localStorage.setItem(DOC_VISIT_KEY, JSON.stringify(v)) }

function readOrgRequestStore() {
  try { return JSON.parse(localStorage.getItem(ORG_REQUESTS_KEY) || '{}') } catch { return {} }
}
function writeOrgRequestStore(v) { localStorage.setItem(ORG_REQUESTS_KEY, JSON.stringify(v)) }

function readOrgAccountStore() {
  try { return JSON.parse(localStorage.getItem(ORG_ACCOUNTS_KEY) || '{}') } catch { return {} }
}
function writeOrgAccountStore(v) { localStorage.setItem(ORG_ACCOUNTS_KEY, JSON.stringify(v)) }

function readUserProfileStore() {
  try { return JSON.parse(localStorage.getItem(USER_PROFILE_KEY) || '{}') } catch { return {} }
}
function writeUserProfileStore(v) { localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(v)) }

function normalizeOrgId(name) {
  return `org_${String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')}_${Date.now().toString().slice(-5)}`
}

function seedApplicants() {
  return [
    { id: 'app_001', phone: '9876543210', fullName: 'Riya Sharma', appliedFor: 'Software Engineer', appliedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
    { id: 'app_002', phone: '9765432109', fullName: 'Arjun Mehta', appliedFor: 'Data Analyst', appliedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
    { id: 'app_003', phone: '9654321098', fullName: 'Sara Khan', appliedFor: 'Product Intern', appliedAt: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString() },
  ]
}

function seedDummyRequests() {
  const now = Date.now()
  return [
    {
      id: 'req_hire_001',
      organizationId: 'org_nova_tech',
      organizationName: 'NovaTech Systems Pvt Ltd',
      organizationType: 'Company',
      purpose: 'Pre-employment verification',
      requestedDocuments: ['10th Marksheet (SSC)', '12th Marksheet (HSC)', 'Experience Letter'],
      status: 'pending',
      requestedAt: new Date(now - 2 * 60 * 60 * 1000).toISOString(),
      decisionAt: null,
      visibleToOrganization: false,
    },
    {
      id: 'req_loan_002',
      organizationId: 'org_bank_bharat',
      organizationName: 'Bank of Bharat',
      organizationType: 'Financial Institution',
      purpose: 'Personal loan eligibility check',
      requestedDocuments: ['Bank Statement', 'Income Tax Return', 'Salary Slip'],
      status: 'approved',
      requestedAt: new Date(now - 26 * 60 * 60 * 1000).toISOString(),
      decisionAt: new Date(now - 24 * 60 * 60 * 1000).toISOString(),
      visibleToOrganization: true,
    },
    {
      id: 'req_college_003',
      organizationId: 'org_west_college',
      organizationName: 'Westland Institute of Technology',
      organizationType: 'Institution',
      purpose: 'Admission document screening',
      requestedDocuments: ['10th Marksheet (SSC)', '12th Marksheet (HSC)'],
      status: 'rejected',
      requestedAt: new Date(now - 4 * 24 * 60 * 60 * 1000).toISOString(),
      decisionAt: new Date(now - 3 * 24 * 60 * 60 * 1000).toISOString(),
      visibleToOrganization: false,
    },
  ]
}

const AuthFlowContext = createContext(null)

// Deterministically generate a fake linked phone from an Aadhaar number
function deriveLinkedPhone(aadhaar) {
  const seed = String(aadhaar)
    .split('')
    .reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) & 0x7fffffff, 7)
  const prefix = ['98', '97', '96', '91', '90', '87', '86', '85'][
    seed % 8
  ]
  const suffix = String((seed % 90000000) + 10000000)
  return prefix + suffix
}

export function AuthFlowProvider({ children }) {
  const [phoneInput, setPhoneInput] = useState('')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [pin, setPin] = useState('')
  const [confirmPin, setConfirmPin] = useState('')
  const [profileName, setProfileName] = useState('')
  const [error, setError] = useState('')
  // Aadhaar flow
  const [aadhaarInput, setAadhaarInput] = useState('')
  const [aadhaarLinkedPhone, setAadhaarLinkedPhone] = useState('')
  const [aadhaarOtp, setAadhaarOtp] = useState('')
  const [aadhaarVerified, setAadhaarVerified] = useState(false)

  // Vault docs & consents (keyed by phone in localStorage)
  const [vaultDocs, setVaultDocs] = useState([])
  const [userConsents, setUserConsents] = useState([])
  const [docVisitCounts, setDocVisitCounts] = useState({})
  const [orgRequests, setOrgRequests] = useState([])
  const [currentOrganization, setCurrentOrganization] = useState(null)
  const [organizationIncomingRequests, setOrganizationIncomingRequests] = useState([])

  function clearError() {
    setError('')
  }

  function resetInputs() {
    setOtp('')
    setPin('')
    setConfirmPin('')
    setError('')
  }

  function resetFlow() {
    setPhoneInput('')
    setPhone('')
    setProfileName('')
    resetInputs()
  }

  function logoutOrganization() {
    setCurrentOrganization(null)
    setOrganizationIncomingRequests([])
  }

  function startFromLanding() {
    resetInputs()
  }

  function submitPhone() {
    const normalized = normalizePhone(phoneInput)
    if (normalized.length !== 10) {
      setError('Please enter a valid 10 digit phone number.')
      return { ok: false }
    }

    setPhone(normalized)
  const profileStore = readUserProfileStore()
  setProfileName(profileStore[normalized]?.name || '')
    setError('')
    setOtp('')
    setPin('')
    setConfirmPin('')
    return { ok: true, next: '/auth/otp' }
  }

  function submitOtp() {
    if (!/^\d{6}$/.test(otp)) {
      setError('Enter any 6 digit OTP for demo login.')
      return { ok: false }
    }

    const store = readPinStore()
    setError('')
    setPin('')
    setConfirmPin('')

    if (store[phone]) {
      return { ok: true, next: '/auth/pin-login' }
    }
    return { ok: true, next: '/auth/pin-setup' }
  }

  function submitPinSetup() {
    const cleanName = String(profileName || '').trim().replace(/\s+/g, ' ')
    if (cleanName.length < 2) {
      setError('Please enter your full name (at least 2 characters).')
      return { ok: false }
    }
    if (!/^\d{4,6}$/.test(pin)) {
      setError('PIN must be 4 to 6 digits.')
      return { ok: false }
    }
    if (pin !== confirmPin) {
      setError('PIN and confirm PIN do not match.')
      return { ok: false }
    }

    const store = readPinStore()
    store[phone] = pin
    writePinStore(store)

    const profileStore = readUserProfileStore()
    profileStore[phone] = { name: cleanName, updatedAt: new Date().toISOString() }
    writeUserProfileStore(profileStore)
    setProfileName(cleanName)

    setError('')
    setConfirmPin('')
    // Load vault & consents for this phone
    const v = readVaultStore(); setVaultDocs(v[phone] || [])
    const c = readConsentStore(); setUserConsents(c[phone] || [])
    const d = readDocVisitStore(); setDocVisitCounts(d[phone] || {})
    const rAll = readOrgRequestStore()
    const seeded = rAll[phone] || seedDummyRequests()
    if (!rAll[phone]) {
      rAll[phone] = seeded
      writeOrgRequestStore(rAll)
    }
    setOrgRequests(seeded)
    return { ok: true, next: '/dashboard' }
  }

  function submitPinLogin() {
    if (!/^\d{4,6}$/.test(pin)) {
      setError('Enter your 4 to 6 digit PIN.')
      return { ok: false }
    }

    const store = readPinStore()
    if (store[phone] !== pin) {
      setError('Incorrect PIN. Try again with your saved PIN.')
      return { ok: false }
    }

    const profileStore = readUserProfileStore()
    setProfileName(profileStore[phone]?.name || '')

    setError('')
    // Load vault & consents for this phone
    const v = readVaultStore(); setVaultDocs(v[phone] || [])
    const c = readConsentStore(); setUserConsents(c[phone] || [])
    const d = readDocVisitStore(); setDocVisitCounts(d[phone] || {})
    const rAll = readOrgRequestStore()
    const seeded = rAll[phone] || seedDummyRequests()
    if (!rAll[phone]) {
      rAll[phone] = seeded
      writeOrgRequestStore(rAll)
    }
    setOrgRequests(seeded)
    return { ok: true, next: '/dashboard' }
  }

  function addVaultDoc(doc) {
    const all = readVaultStore()
    const existing = all[phone] || []
    const newDoc = {
      id: `doc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      addedAt: new Date().toISOString(),
      ...doc,
    }
    all[phone] = [newDoc, ...existing]
    writeVaultStore(all)
    setVaultDocs(all[phone])
    return newDoc
  }

  function addConsent(consent) {
    const all = readConsentStore()
    const existing = all[phone] || []
    const newConsent = {
      id: `consent_${Date.now()}`,
      grantedAt: new Date().toISOString(),
      ...consent,
    }
    all[phone] = [newConsent, ...existing]
    writeConsentStore(all)
    setUserConsents(all[phone])
    return newConsent
  }

  function revokeConsent(consentId) {
    const all = readConsentStore()
    const existing = all[phone] || []
    all[phone] = existing.map(c => c.id === consentId ? { ...c, active: false } : c)
    writeConsentStore(all)
    setUserConsents(all[phone])
  }

  function markDocVisited(docId) {
    const all = readDocVisitStore()
    const existing = all[phone] || {}
    const next = { ...existing, [docId]: (existing[docId] || 0) + 1 }
    all[phone] = next
    writeDocVisitStore(all)
    setDocVisitCounts(next)
  }

  function approveOrganizationRequest(requestId) {
    const all = readOrgRequestStore()
    const existing = all[phone] || []
    const target = existing.find((item) => item.id === requestId)
    const profileStore = readUserProfileStore()
    const citizenName = profileStore[phone]?.name || ''
    const updated = existing.map((item) => (
      item.id === requestId
        ? {
            ...item,
            status: 'approved',
            decisionAt: new Date().toISOString(),
            visibleToOrganization: true,
            citizenName,
          }
        : item
    ))
    all[phone] = updated
    writeOrgRequestStore(all)
    setOrgRequests(updated)

    // Keep organization inbox in sync when both roles are used in one runtime session.
    if (currentOrganization?.orgId && target?.organizationId === currentOrganization.orgId) {
      refreshOrganizationRequests(currentOrganization.orgId)
    }
  }

  function rejectOrganizationRequest(requestId) {
    const all = readOrgRequestStore()
    const existing = all[phone] || []
    const target = existing.find((item) => item.id === requestId)
    const updated = existing.map((item) => (
      item.id === requestId
        ? {
            ...item,
            status: 'rejected',
            decisionAt: new Date().toISOString(),
            visibleToOrganization: false,
          }
        : item
    ))
    all[phone] = updated
    writeOrgRequestStore(all)
    setOrgRequests(updated)

    // Keep organization inbox in sync when both roles are used in one runtime session.
    if (currentOrganization?.orgId && target?.organizationId === currentOrganization.orgId) {
      refreshOrganizationRequests(currentOrganization.orgId)
    }
  }

  function createOrganizationAccount(payload) {
    const email = String(payload?.email || '').trim().toLowerCase()
    const password = String(payload?.password || '')

    if (!email) {
      return { ok: false, error: 'Official email is required.' }
    }

    if (!password) {
      return { ok: false, error: 'Password is required.' }
    }

    if (password.length < 8) {
      return { ok: false, error: 'Password must be at least 8 characters.' }
    }

    const all = readOrgAccountStore()
    const existing = Object.values(all).find((acc) => acc.email === email)
    if (existing) {
      return { ok: false, error: 'An organization account already exists for this email. Please login.' }
    }

    const name = String(payload?.name || '').trim()
    const sector = String(payload?.sector || '').trim()
    const description = String(payload?.description || '').trim()

    if (!name || !email || !sector || !description) {
      return { ok: false, error: 'All organization fields are required.' }
    }

    const org = {
      orgId: normalizeOrgId(name),
      name,
      email,
      password,
      sector,
      description,
      createdAt: new Date().toISOString(),
      applicants: seedApplicants(),
    }

    all[org.orgId] = org
    writeOrgAccountStore(all)
    setCurrentOrganization(org)
    setOrganizationIncomingRequests([])
    return { ok: true, next: '/org/dashboard' }
  }

  function loginOrganizationAccount(payload) {
    const email = String(payload?.email || '').trim().toLowerCase()
    const password = String(payload?.password || '')

    if (!email) {
      return { ok: false, error: 'Official email is required.' }
    }

    if (!password) {
      return { ok: false, error: 'Password is required.' }
    }

    const all = readOrgAccountStore()
    const account = Object.values(all).find((acc) => acc.email === email)

    if (!account) {
      return { ok: false, error: 'No organization account found for this email.' }
    }

    if (!account.password) {
      return { ok: false, error: 'This organization account was created before password support. Please create a new account.' }
    }

    if (account.password !== password) {
      return { ok: false, error: 'Incorrect password.' }
    }

    setCurrentOrganization(account)
    refreshOrganizationRequests(account.orgId)
    return { ok: true, next: '/org/dashboard' }
  }

  function refreshOrganizationRequests(orgId) {
    const store = readOrgRequestStore()
    const profileStore = readUserProfileStore()
    const entries = []
    for (const citizenPhone of Object.keys(store)) {
      const items = Array.isArray(store[citizenPhone]) ? store[citizenPhone] : []
      for (const item of items) {
        if (item.organizationId === orgId) {
          entries.push({
            ...item,
            citizenPhone,
            citizenName: item.citizenName || profileStore[citizenPhone]?.name || '',
          })
        }
      }
    }
    entries.sort((a, b) => (a.requestedAt < b.requestedAt ? 1 : -1))
    setOrganizationIncomingRequests(entries)
  }

  function organizationRequestDocuments(payload) {
    if (!currentOrganization) {
      return { ok: false, error: 'Organization session not found.' }
    }

    const applicantPhone = String(payload?.applicantPhone || '').replace(/\D/g, '').slice(-10)
    const requestedDocuments = Array.isArray(payload?.requestedDocuments)
      ? payload.requestedDocuments.map((d) => String(d)).filter(Boolean)
      : []
    const purpose = String(payload?.purpose || '').trim()

    if (applicantPhone.length !== 10) {
      return { ok: false, error: 'Applicant phone must be 10 digits.' }
    }
    if (requestedDocuments.length === 0) {
      return { ok: false, error: 'Select at least one document.' }
    }
    if (!purpose) {
      return { ok: false, error: 'Purpose is required.' }
    }

    const all = readOrgRequestStore()
    const existing = all[applicantPhone] || []
    const next = {
      id: `req_org_${Date.now()}`,
      organizationId: currentOrganization.orgId,
      organizationName: currentOrganization.name,
      organizationType: currentOrganization.sector,
      purpose,
      requestedDocuments,
      status: 'pending',
      requestedAt: new Date().toISOString(),
      decisionAt: null,
      visibleToOrganization: false,
    }
    all[applicantPhone] = [next, ...existing]
    writeOrgRequestStore(all)

    // Update citizen side state if same citizen is currently logged in this session.
    if (phone && phone === applicantPhone) {
      setOrgRequests(all[applicantPhone])
    }

    refreshOrganizationRequests(currentOrganization.orgId)
    return { ok: true, requestId: next.id }
  }

  function submitAadhaar() {
    const cleaned = String(aadhaarInput || '').replace(/\D/g, '')
    if (cleaned.length !== 12) {
      setError('Enter a valid 12 digit Aadhaar number.')
      return { ok: false }
    }
    if (cleaned.startsWith('0')) {
      setError('Aadhaar number cannot start with 0.')
      return { ok: false }
    }
    const linked = deriveLinkedPhone(cleaned)
    setAadhaarLinkedPhone(linked)
    setAadhaarOtp('')
    setError('')
    return { ok: true, next: '/aadhaar/otp' }
  }

  function submitAadhaarOtp() {
    if (!/^\d{6}$/.test(aadhaarOtp)) {
      setError('Enter any 6 digit OTP for demo verification.')
      return { ok: false }
    }
    setAadhaarVerified(true)
    setError('')
    return { ok: true, next: '/dashboard' }
  }

  const value = useMemo(
    () => ({
      phoneInput,
      setPhoneInput,
      phone,
      otp,
      setOtp,
      pin,
      setPin,
      confirmPin,
      setConfirmPin,
      profileName,
      setProfileName,
      error,
      clearError,
      resetFlow,
      startFromLanding,
      submitPhone,
      submitOtp,
      submitPinSetup,
      submitPinLogin,
      maskedPhone:
        phone && phone.length === 10
          ? `${phone.slice(0, 2)}******${phone.slice(-2)}`
          : '',
      displayName: String(profileName || '').trim() || (phone && phone.length === 10
        ? `${phone.slice(0, 2)}******${phone.slice(-2)}`
        : 'User'),
      // Aadhaar
      aadhaarInput,
      setAadhaarInput,
      aadhaarLinkedPhone,
      aadhaarOtp,
      setAadhaarOtp,
      aadhaarVerified,
      submitAadhaar,
      submitAadhaarOtp,
      // Vault
      vaultDocs,
      addVaultDoc,
      docVisitCounts,
      markDocVisited,
      // Consents
      userConsents,
      addConsent,
      revokeConsent,
      // Organization requests
      orgRequests,
      approveOrganizationRequest,
      rejectOrganizationRequest,
      // Organization account type
      currentOrganization,
      createOrganizationAccount,
      loginOrganizationAccount,
      organizationRequestDocuments,
      organizationIncomingRequests,
      refreshOrganizationRequests,
      logoutOrganization,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [phoneInput, phone, otp, pin, confirmPin, profileName, error, aadhaarInput, aadhaarLinkedPhone, aadhaarOtp, aadhaarVerified, vaultDocs, docVisitCounts, userConsents, orgRequests, currentOrganization, organizationIncomingRequests],
  )

  return <AuthFlowContext.Provider value={value}>{children}</AuthFlowContext.Provider>
}

export function useAuthFlow() {
  const ctx = useContext(AuthFlowContext)
  if (!ctx) {
    throw new Error('useAuthFlow must be used within AuthFlowProvider')
  }
  return ctx
}

import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

const INSTITUTIONS = [
  { id: 'bank-of-bharat', name: 'Bank of Bharat', type: 'Financial' },
  { id: 'national-skill-mission', name: 'National Skill Mission', type: 'Government' },
  { id: 'city-health-grid', name: 'City Health Grid', type: 'Healthcare' },
]

const ALL_FIELDS = [
  { id: 'identity_full_name', label: 'Full Name' },
  { id: 'identity_aadhaar_last4', label: 'Aadhaar Last 4 Digits' },
  { id: 'identity_dob', label: 'Date of Birth' },
  { id: 'education_doc_count', label: 'Education Document Count' },
  { id: 'account_phone_last4', label: 'Phone Last 4 Digits' },
]

const EXPIRY_OPTIONS = [
  { label: '1 Hour', minutes: 60 },
  { label: '6 Hours', minutes: 360 },
  { label: '24 Hours', minutes: 1440 },
  { label: '7 Days', minutes: 10080 },
]

export default function ConsentsPage() {
  const navigate = useNavigate()
  const { phone, userConsents, addConsent, revokeConsent } = useAuthFlow()

  const [institutionId, setInstitutionId] = useState(INSTITUTIONS[0].id)
  const [purpose, setPurpose] = useState('')
  const [selectedFields, setSelectedFields] = useState([])
  const [expiryMinutes, setExpiryMinutes] = useState(EXPIRY_OPTIONS[1].minutes)
  const [formError, setFormError] = useState('')
  const [lastAdded, setLastAdded] = useState(null)

  if (!phone) return <Navigate to="/" replace />

  function toggleField(fieldId) {
    setSelectedFields(prev =>
      prev.includes(fieldId) ? prev.filter(f => f !== fieldId) : [...prev, fieldId]
    )
  }

  function selectAllFields() {
    setSelectedFields(ALL_FIELDS.map((field) => field.id))
  }

  function clearSelectedFields() {
    setSelectedFields([])
  }

  function handleGrant(e) {
    e.preventDefault()
    setFormError('')
    if (!purpose.trim()) {
      setFormError('Please describe the purpose of this consent.')
      return
    }
    if (selectedFields.length === 0) {
      setFormError('Select at least one field to share.')
      return
    }

    const institution = INSTITUTIONS.find(i => i.id === institutionId)
    const expiresAt = new Date(Date.now() + expiryMinutes * 60 * 1000).toISOString()

    const consent = addConsent({
      institutionId,
      institutionName: institution.name,
      purpose: purpose.trim(),
      fields: selectedFields,
      expiryMinutes,
      expiresAt,
      active: true,
    })

    setLastAdded(consent)
    setPurpose('')
    setSelectedFields([])
  }

  function isExpired(consent) {
    return new Date(consent.expiresAt).getTime() <= Date.now()
  }

  const activeConsents = userConsents.filter(c => c.active && !isExpired(c))
  const expiredOrRevoked = userConsents.filter(c => !c.active || isExpired(c))

  return (
    <div className="vault-page">
      <header className="vault-header">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>← Dashboard</button>
        <div className="vault-title">
          <span className="vault-icon">🤝</span>
          <h1>Consent Manager</h1>
        </div>
      </header>

      <div className="vault-body">
        {/* Grant new consent */}
        <section className="vault-card">
          <p className="section-kicker">Data Sharing Controls</p>
          <h2>Grant New Consent</h2>
          <p className="vault-sub">Control exactly which fields a verified institution can access and for how long.</p>
          <p className="info-banner">Tip: Share the minimum fields needed and keep durations short whenever possible.</p>

          <form className="vault-form" onSubmit={handleGrant}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="inst">Institution</label>
                <select id="inst" value={institutionId} onChange={e => setInstitutionId(e.target.value)}>
                  {INSTITUTIONS.map(i => (
                    <option key={i.id} value={i.id}>{i.name} ({i.type})</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="expiry">Access Duration</label>
                <select id="expiry" value={expiryMinutes} onChange={e => setExpiryMinutes(Number(e.target.value))}>
                  {EXPIRY_OPTIONS.map(o => (
                    <option key={o.minutes} value={o.minutes}>{o.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="purpose">Purpose</label>
              <input
                id="purpose"
                type="text"
                placeholder="e.g. Loan eligibility verification"
                value={purpose}
                onChange={e => setPurpose(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Fields to Share</label>
              <div className="quick-actions">
                <button className="secondary-btn sm-btn" type="button" onClick={selectAllFields}>Select All</button>
                <button className="secondary-btn sm-btn" type="button" onClick={clearSelectedFields}>Clear</button>
              </div>
              <div className="field-checkboxes">
                {ALL_FIELDS.map(f => (
                  <label key={f.id} className={`field-pill ${selectedFields.includes(f.id) ? 'active' : ''}`}>
                    <input
                      type="checkbox"
                      checked={selectedFields.includes(f.id)}
                      onChange={() => toggleField(f.id)}
                    />
                    {f.label}
                  </label>
                ))}
              </div>
            </div>

            {formError && <p className="error-msg">{formError}</p>}

            <button className="primary-btn vault-btn" type="submit">Grant Consent</button>
          </form>

          {lastAdded && (
            <div className="doc-success-banner">
              ✅ Consent granted to <strong>{lastAdded.institutionName}</strong> — expires {new Date(lastAdded.expiresAt).toLocaleString()}.
            </div>
          )}
        </section>

        {/* Active consents */}
        {activeConsents.length > 0 && (
          <section className="vault-card">
            <h2>Active Consents ({activeConsents.length})</h2>
            <p className="section-hint">You can revoke active consent at any time. Revocation blocks future access immediately.</p>
            <div className="doc-list">
              {activeConsents.map(c => (
                <div key={c.id} className="doc-item consent-item">
                  <div className="doc-item-icon">✅</div>
                  <div className="doc-item-body">
                    <strong>{c.institutionName}</strong>
                    <span className="doc-meta">Purpose: {c.purpose}</span>
                    <span className="doc-meta">Fields: {c.fields.map(f => ALL_FIELDS.find(af => af.id === f)?.label || f).join(', ')}</span>
                    <span className="doc-meta consent-expiry">Expires: {new Date(c.expiresAt).toLocaleString()}</span>
                  </div>
                  <button className="revoke-btn" onClick={() => revokeConsent(c.id)}>Revoke</button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Expired / revoked */}
        {expiredOrRevoked.length > 0 && (
          <section className="vault-card">
            <h2>Expired / Revoked ({expiredOrRevoked.length})</h2>
            <p className="section-hint">These entries are kept for history and transparency.</p>
            <div className="doc-list">
              {expiredOrRevoked.map(c => (
                <div key={c.id} className="doc-item consent-item consent-item--inactive">
                  <div className="doc-item-icon">❌</div>
                  <div className="doc-item-body">
                    <strong>{c.institutionName}</strong>
                    <span className="doc-meta">Purpose: {c.purpose}</span>
                    <span className="doc-meta">{!c.active ? 'Revoked by you' : `Expired ${new Date(c.expiresAt).toLocaleString()}`}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {userConsents.length === 0 && (
          <section className="vault-card vault-card--empty">
            <p>No consents granted yet. Use the form above to share specific data with verified institutions.</p>
          </section>
        )}
      </div>
    </div>
  )
}

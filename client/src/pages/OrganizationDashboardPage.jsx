import { useEffect, useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

const REQUESTABLE_DOCS = [
  '10th Marksheet (SSC)',
  '12th Marksheet (HSC)',
  'Experience Letter',
  'Offer Letter',
  'Salary Slip',
  'Bank Statement',
  'Income Tax Return',
  'Medical Certificate',
]

function OrganizationDashboardPage() {
  const navigate = useNavigate()
  const {
    currentOrganization,
    organizationIncomingRequests,
    refreshOrganizationRequests,
    organizationRequestDocuments,
    logoutOrganization,
  } = useAuthFlow()

  const [selectedApplicantPhone, setSelectedApplicantPhone] = useState('')
  const [purpose, setPurpose] = useState('')
  const [selectedDocs, setSelectedDocs] = useState([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (currentOrganization?.orgId) {
      refreshOrganizationRequests(currentOrganization.orgId)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentOrganization?.orgId])

  const approvedShares = useMemo(
    () => organizationIncomingRequests.filter((item) => item.status === 'approved' && item.visibleToOrganization),
    [organizationIncomingRequests],
  )
  const pendingRequests = useMemo(
    () => organizationIncomingRequests.filter((item) => item.status === 'pending'),
    [organizationIncomingRequests],
  )

  if (!currentOrganization) {
    return <Navigate to="/org/login" replace />
  }

  function toggleDoc(doc) {
    setSelectedDocs((prev) => (prev.includes(doc) ? prev.filter((d) => d !== doc) : [...prev, doc]))
  }

  function handleSendRequest(e) {
    e.preventDefault()
    setError('')
    setSuccess('')

    const result = organizationRequestDocuments({
      applicantPhone: selectedApplicantPhone,
      requestedDocuments: selectedDocs,
      purpose,
    })

    if (!result.ok) {
      setError(result.error || 'Unable to send request')
      return
    }

    setSuccess('Request sent successfully. Applicant will see it in Request page.')
    setSelectedDocs([])
    setPurpose('')
  }

  function handleLogout() {
    logoutOrganization()
    navigate('/')
  }

  return (
    <div className="dashboard-ref dashboard-ref--org">
      <aside className="dash-rail" aria-label="Organization Menu">
        <div className="rail-logo">OR</div>
        <nav className="rail-nav">
          <button className="rail-btn rail-btn--active" type="button" title="Organization Dashboard">
            <span>◉</span>
          </button>
          <button className="rail-btn" type="button" title="Request Builder" onClick={() => document.getElementById('org-request-builder')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
            <span>✦</span>
          </button>
          <button className="rail-btn" type="button" title="Approved Shares" onClick={() => document.getElementById('org-approved-shares')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
            <span>▦</span>
          </button>
        </nav>
        <button className="rail-btn rail-btn--logout" type="button" onClick={handleLogout} title="Logout">
          <span>↦</span>
        </button>
      </aside>

      <main className="dashboard-ref-main">
        <section className="dashboard-ref-center">
          <div className="welcome-card">
            <div>
              <p className="section-kicker">Organization Portal</p>
              <h1>{currentOrganization.name}</h1>
              <p>{currentOrganization.sector}. Review applicants, request only required documents, and track approved visibility in one place.</p>
            </div>
            <div className="welcome-figure">🏢</div>
          </div>

          <div className="section-head">
            <h2>Applicant Queue</h2>
            <p className="section-hint">Click Request Documents to auto-fill the applicant phone in the builder panel.</p>
          </div>

          <div className="org-applicant-list">
            {currentOrganization.applicants.map((applicant) => (
              <article key={applicant.id} className="org-applicant-card">
                <h3>{applicant.fullName}</h3>
                <p>Applied for: {applicant.appliedFor}</p>
                <p>Phone: {applicant.phone}</p>
                <p>Applied: {new Date(applicant.appliedAt).toLocaleDateString()}</p>
                <button
                  className="primary-btn sm-btn"
                  onClick={() => setSelectedApplicantPhone(applicant.phone)}
                >
                  Request Documents
                </button>
              </article>
            ))}
          </div>

          <div className="section-head" id="org-approved-shares">
            <h2>Approved Shares</h2>
            <p className="section-hint">These requests are approved by citizens and now visible to your organization.</p>
          </div>

          {approvedShares.length === 0 ? (
            <div className="empty-block"><p>No approved shares yet.</p></div>
          ) : (
            <div className="doc-list">
              {approvedShares.map((item) => (
                <article key={`${item.id}_${item.citizenPhone}`} className="doc-item">
                  <div className="doc-item-icon">✅</div>
                  <div className="doc-item-body">
                    <strong>Citizen: {item.citizenName || item.citizenPhone}</strong>
                    {item.citizenName && <span className="doc-meta">Phone: {item.citizenPhone}</span>}
                    <span className="doc-meta">Purpose: {item.purpose}</span>
                    <span className="doc-meta">Documents shared: {item.requestedDocuments.join(', ')}</span>
                    <span className="doc-meta">Approved at: {item.decisionAt ? new Date(item.decisionAt).toLocaleString() : 'N/A'}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <aside className="dashboard-ref-side" id="org-request-builder">
          <div className="mini-stats-grid">
            <article>
              <h3>{currentOrganization.applicants.length}</h3>
              <p>Applicants</p>
            </article>
            <article>
              <h3>{pendingRequests.length}</h3>
              <p>Pending requests</p>
            </article>
          </div>

          <section className="stats-card">
            <h3>Access Pulse</h3>
            <p>Approved shares: {approvedShares.length}</p>
            <div className="sparkline" aria-hidden="true">
              <span style={{ height: '22%' }} />
              <span style={{ height: '36%' }} />
              <span style={{ height: '42%' }} />
              <span style={{ height: '34%' }} />
              <span style={{ height: '64%' }} />
              <span style={{ height: '56%' }} />
              <span style={{ height: '46%' }} />
            </div>
          </section>

          <section className="top-used-card">
            <p className="section-kicker">Request Builder</p>
            <h3>Request Access</h3>
            <p className="dash-sub">Send access requests for required documents only. Files become visible after citizen approval.</p>
            <p className="info-banner">Best practice: add a clear purpose and request only necessary documents.</p>

            <form className="vault-form" onSubmit={handleSendRequest}>
              <div className="form-group">
                <label htmlFor="applicant-phone">Applicant Phone</label>
                <input
                  id="applicant-phone"
                  type="text"
                  inputMode="numeric"
                  value={selectedApplicantPhone}
                  onChange={(e) => setSelectedApplicantPhone(e.target.value)}
                  placeholder="Select applicant or enter 10-digit phone"
                />
              </div>

              <div className="form-group">
                <label htmlFor="org-purpose">Purpose</label>
                <input
                  id="org-purpose"
                  type="text"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  placeholder="e.g. Employment verification"
                />
              </div>

              <div className="form-group">
                <label>Requested Documents</label>
                <div className="field-checkboxes">
                  {REQUESTABLE_DOCS.map((doc) => (
                    <label key={doc} className={`field-pill ${selectedDocs.includes(doc) ? 'active' : ''}`}>
                      <input
                        type="checkbox"
                        checked={selectedDocs.includes(doc)}
                        onChange={() => toggleDoc(doc)}
                      />
                      {doc}
                    </label>
                  ))}
                </div>
              </div>

              {error && <p className="error-msg">{error}</p>}
              {success && <p className="success-msg">{success}</p>}

              <button className="primary-btn" type="submit">Send Request</button>
            </form>
          </section>
        </aside>
      </main>
    </div>
  )
}

export default OrganizationDashboardPage

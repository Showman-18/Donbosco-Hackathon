import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'
import DashboardRail from './DashboardRail'

function DashboardRequestPage() {
  const navigate = useNavigate()
  const {
    phone,
    displayName,
    orgRequests,
    vaultDocs,
    docVisitCounts,
    markDocVisited,
    approveOrganizationRequest,
    rejectOrganizationRequest,
    resetFlow,
  } = useAuthFlow()

  if (!phone) return <Navigate to="/" replace />

  const pendingRequests = orgRequests.filter((request) => request.status === 'pending')
  const historyRequests = orgRequests.filter((request) => request.status !== 'pending')
  const verifiedDocs = vaultDocs.filter((doc) => doc.digitallySigned)
  const topVisited = [...verifiedDocs]
    .sort((a, b) => (docVisitCounts[b.id] || 0) - (docVisitCounts[a.id] || 0))
    .slice(0, 4)
  const totalVisits = verifiedDocs.reduce((sum, doc) => sum + (docVisitCounts[doc.id] || 0), 0)

  function statusLabel(status) {
    if (status === 'approved') return 'Approved'
    if (status === 'rejected') return 'Rejected'
    return 'Pending'
  }

  function handleLogout() {
    resetFlow()
    navigate('/')
  }

  return (
    <div className="dashboard-ref dashboard-ref--requests">
      <DashboardRail onLogout={handleLogout} />

      <main className="dashboard-ref-main">
        <section className="dashboard-ref-center">
          <div className="welcome-card">
            <div>
              <p className="section-kicker">Consent Decisions</p>
              <h1>Requests</h1>
              <p>Review organization access requests. Signed in as {displayName}. Approve only when purpose and requested documents match your intent.</p>
            </div>
            <div className="welcome-figure">✦</div>
          </div>

          <div className="request-summary">
            <p>Total requests: <strong>{orgRequests.length}</strong></p>
            <p>Pending: <strong>{pendingRequests.length}</strong></p>
            <button className="primary-btn sm-btn" onClick={() => navigate('/consents')}>
              Open Consent Manager
            </button>
          </div>

          <h3 className="panel-title">Pending Requests</h3>
          <p className="section-hint">Approve to allow controlled sharing. Reject to keep all requested files private.</p>
          {pendingRequests.length === 0 ? (
            <div className="empty-block">
              <p>No pending requests right now.</p>
            </div>
          ) : (
            <div className="doc-list">
              {pendingRequests.map((request) => (
                <article key={request.id} className="doc-item request-item request-item--pending">
                  <div className="doc-item-icon">🏢</div>
                  <div className="doc-item-body">
                    <strong>{request.organizationName}</strong>
                    <span className="doc-meta">Type: {request.organizationType}</span>
                    <span className="doc-meta">Purpose: {request.purpose}</span>
                    <span className="doc-meta">Requested: {new Date(request.requestedAt).toLocaleString()}</span>
                    <span className="doc-meta">Documents: {request.requestedDocuments.join(', ')}</span>
                    <span className="request-status request-status--pending">{statusLabel(request.status)}</span>
                  </div>
                  <div className="request-actions">
                    <button className="primary-btn sm-btn" onClick={() => approveOrganizationRequest(request.id)}>
                      Approve
                    </button>
                    <button className="revoke-btn" onClick={() => rejectOrganizationRequest(request.id)}>
                      Reject
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          <h3 className="panel-title panel-title--spaced">Past History</h3>
          <p className="section-hint">Past approvals and rejections remain visible here for transparency and audit trail.</p>
          {historyRequests.length === 0 ? (
            <div className="empty-block">
              <p>No request history yet.</p>
            </div>
          ) : (
            <div className="doc-list">
              {historyRequests.map((request) => (
                <article key={request.id} className="doc-item request-item">
                  <div className="doc-item-icon">📜</div>
                  <div className="doc-item-body">
                    <strong>{request.organizationName}</strong>
                    <span className="doc-meta">Purpose: {request.purpose}</span>
                    <span className="doc-meta">Documents: {request.requestedDocuments.join(', ')}</span>
                    <span className="doc-meta">Requested: {new Date(request.requestedAt).toLocaleString()}</span>
                    {request.decisionAt && <span className="doc-meta">Decision: {new Date(request.decisionAt).toLocaleString()}</span>}
                    <span className={`request-status ${request.status === 'approved' ? 'request-status--approved' : 'request-status--rejected'}`}>
                      {statusLabel(request.status)}
                    </span>
                    <span className="doc-meta">Visibility to organization: {request.visibleToOrganization ? 'Enabled' : 'Blocked'}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <aside className="dashboard-ref-side">
          <div className="mini-stats-grid">
            <article>
              <h3>{pendingRequests.length}</h3>
              <p>Pending requests</p>
            </article>
            <article>
              <h3>{historyRequests.length}</h3>
              <p>Request history</p>
            </article>
          </div>

          <section className="stats-card">
            <h3>Activity Pulse</h3>
            <p>Total interactions: {totalVisits}</p>
            <div className="sparkline" aria-hidden="true">
              <span style={{ height: '24%' }} />
              <span style={{ height: '30%' }} />
              <span style={{ height: '40%' }} />
              <span style={{ height: '25%' }} />
              <span style={{ height: '54%' }} />
              <span style={{ height: '42%' }} />
              <span style={{ height: '36%' }} />
            </div>
          </section>

          <section className="top-used-card">
            <h3>Most Accessed</h3>
            {topVisited.length === 0 ? (
              <p>No usage yet.</p>
            ) : (
              <ol>
                {topVisited.map((doc) => (
                  <li key={doc.id}>
                    <span>{doc.title}</span>
                    <button className="secondary-btn sm-btn" onClick={() => markDocVisited(doc.id)}>Open</button>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </aside>
      </main>
    </div>
  )
}

export default DashboardRequestPage

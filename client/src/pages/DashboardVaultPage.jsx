import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'
import DashboardRail from './DashboardRail'

function DashboardVaultPage() {
  const navigate = useNavigate()
  const { phone, displayName, vaultDocs, docVisitCounts, markDocVisited, resetFlow } = useAuthFlow()

  if (!phone) return <Navigate to="/" replace />

  const verifiedDocs = vaultDocs.filter((doc) => doc.digitallySigned)
  const topVisited = [...verifiedDocs]
    .sort((a, b) => (docVisitCounts[b.id] || 0) - (docVisitCounts[a.id] || 0))
    .slice(0, 4)
  const totalVisits = verifiedDocs.reduce((sum, doc) => sum + (docVisitCounts[doc.id] || 0), 0)

  function handleLogout() {
    resetFlow()
    navigate('/')
  }

  return (
    <div className="dashboard-ref dashboard-ref--vault">
      <DashboardRail onLogout={handleLogout} />

      <main className="dashboard-ref-main">
        <section className="dashboard-ref-center">
          <div className="welcome-card">
            <div>
              <p className="section-kicker">Secure Storage</p>
              <h1>Vault</h1>
              <p>Your verified documents are stored here. Signed in as {displayName}. Open any file to review details before sharing.</p>
            </div>
            <div className="welcome-figure">🔏</div>
          </div>

          {verifiedDocs.length === 0 ? (
            <div className="empty-block">
              <p>No verified documents available in vault yet.</p>
              <div className="cta-row">
                <button className="primary-btn sm-btn" onClick={() => navigate('/dashboard/search')}>Add Your First Document</button>
              </div>
            </div>
          ) : (
            <div className="ref-list">
              {verifiedDocs.map((doc) => (
                <article className="ref-row" key={doc.id}>
                  <div className="ref-doc-icon">📄</div>
                  <div className="ref-doc-main">
                    <strong>{doc.title}</strong>
                    <span>{doc.issuedBy}</span>
                  </div>
                  <div className="ref-doc-meta">
                    <span>{new Date(doc.addedAt).toLocaleDateString()}</span>
                    <span>{docVisitCounts[doc.id] || 0} visits</span>
                  </div>
                  <button className="secondary-btn sm-btn" onClick={() => markDocVisited(doc.id)}>
                    Open
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        <aside className="dashboard-ref-side">
          <div className="mini-stats-grid">
            <article>
              <h3>{verifiedDocs.length}</h3>
              <p>Verified docs</p>
            </article>
            <article>
              <h3>{vaultDocs.length}</h3>
              <p>Total docs</p>
            </article>
          </div>

          <section className="stats-card">
            <h3>Activity Pulse</h3>
            <p>Total interactions: {totalVisits}</p>
            <div className="sparkline" aria-hidden="true">
              <span style={{ height: '28%' }} />
              <span style={{ height: '36%' }} />
              <span style={{ height: '45%' }} />
              <span style={{ height: '33%' }} />
              <span style={{ height: '70%' }} />
              <span style={{ height: '58%' }} />
              <span style={{ height: '48%' }} />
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

export default DashboardVaultPage

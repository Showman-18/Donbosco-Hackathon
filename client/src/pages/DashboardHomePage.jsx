import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'
import DashboardRail from './DashboardRail'

function DashboardHomePage() {
  const navigate = useNavigate()
  const { phone, displayName, vaultDocs, docVisitCounts, markDocVisited, resetFlow } = useAuthFlow()

  if (!phone) return <Navigate to="/" replace />

  const verifiedDocs = vaultDocs.filter((doc) => doc.digitallySigned)
  const topVisited = [...verifiedDocs]
    .sort((a, b) => (docVisitCounts[b.id] || 0) - (docVisitCounts[a.id] || 0))
    .slice(0, 4)
  const totalVisits = verifiedDocs.reduce((sum, doc) => sum + (docVisitCounts[doc.id] || 0), 0)
  const completedCount = verifiedDocs.length
  const inProgressCount = Math.max(0, vaultDocs.length - verifiedDocs.length)

  function handleLogout() {
    resetFlow()
    navigate('/')
  }

  return (
    <div className="dashboard-ref dashboard-ref--home">
      <DashboardRail onLogout={handleLogout} />

      <main className="dashboard-ref-main">
        <section className="dashboard-ref-center">
          <div className="welcome-card">
            <div>
              <p className="section-kicker">Dashboard Overview</p>
              <h1>Trust Command Center</h1>
              <p>Welcome back, {displayName}. Use this screen to review verified documents and activity at a glance.</p>
            </div>
            <div className="welcome-figure">🛡</div>
          </div>

          <div className="section-head">
            <h2>Verified Document Feed</h2>
            <button className="secondary-btn sm-btn" onClick={() => navigate('/dashboard/vault')}>Open Vault</button>
          </div>
          <p className="section-hint">Inspect a document to increase access count and track frequently used files.</p>

          {verifiedDocs.length === 0 ? (
            <div className="empty-block">
              <p>No verified documents found yet. Start with Education or Healthcare and add your first document to unlock this feed.</p>
              <div className="cta-row">
                <button className="primary-btn sm-btn" onClick={() => navigate('/dashboard/search')}>Add Documents</button>
                <button className="secondary-btn sm-btn" onClick={() => navigate('/dashboard/vault')}>Go to Vault</button>
              </div>
            </div>
          ) : (
            <div className="ref-list">
              {verifiedDocs.map((doc) => (
                <article key={doc.id} className="ref-row">
                  <div className="ref-doc-icon">📄</div>
                  <div className="ref-doc-main">
                    <strong>{doc.title}</strong>
                    <span>{doc.issuedBy}</span>
                  </div>
                  <div className="ref-doc-meta">
                    <span>{new Date(doc.addedAt).toLocaleDateString()}</span>
                    <span>{docVisitCounts[doc.id] || 0} visits</span>
                  </div>
                    <button className="primary-btn sm-btn" onClick={() => markDocVisited(doc.id)}>Inspect</button>
                </article>
              ))}
            </div>
          )}
        </section>

        <aside className="dashboard-ref-side">
          <div className="mini-stats-grid">
            <article>
              <h3>{completedCount}</h3>
              <p>Verified</p>
            </article>
            <article>
              <h3>{inProgressCount}</h3>
              <p>Pending verify</p>
            </article>
          </div>

          <section className="stats-card">
            <h3>Activity Pulse</h3>
            <p>Total interactions: {totalVisits}</p>
            <div className="sparkline" aria-hidden="true">
              <span style={{ height: '26%' }} />
              <span style={{ height: '34%' }} />
              <span style={{ height: '48%' }} />
              <span style={{ height: '30%' }} />
              <span style={{ height: '74%' }} />
              <span style={{ height: '60%' }} />
              <span style={{ height: '52%' }} />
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

export default DashboardHomePage

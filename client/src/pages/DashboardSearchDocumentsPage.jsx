import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'
import DashboardRail from './DashboardRail'

const CATALOG = [
  { title: '10th Marksheet (SSC)', category: 'Education', route: '/vault/education', verified: true },
  { title: '12th Marksheet (HSC)', category: 'Education', route: '/vault/education', verified: true },
  { title: 'Blood Report', category: 'Healthcare', route: '/vault/healthcare', verified: false },
  { title: 'Prescription', category: 'Healthcare', route: '/vault/healthcare', verified: false },
  { title: 'Vaccination Record', category: 'Healthcare', route: '/vault/healthcare', verified: false },
  { title: 'Bank Statement', category: 'Finance', route: '/vault/finance', verified: false },
  { title: 'Income Tax Return', category: 'Finance', route: '/vault/finance', verified: false },
  { title: 'Salary Slip', category: 'Finance', route: '/vault/finance', verified: false },
  { title: 'Offer Letter', category: 'Employment', route: '/vault/employment', verified: false },
  { title: 'Experience Letter', category: 'Employment', route: '/vault/employment', verified: false },
  { title: 'Payslip', category: 'Employment', route: '/vault/employment', verified: false },
]

function DashboardSearchDocumentsPage() {
  const navigate = useNavigate()
  const { phone, displayName, vaultDocs, docVisitCounts, markDocVisited, resetFlow } = useAuthFlow()

  if (!phone) return <Navigate to="/" replace />

  const unverifiedCatalog = CATALOG.filter((item) => !item.verified)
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
    <div className="dashboard-ref dashboard-ref--search">
      <DashboardRail onLogout={handleLogout} />

      <main className="dashboard-ref-main">
        <section className="dashboard-ref-center">
          <div className="welcome-card">
            <div>
              <p className="section-kicker">Document Explorer</p>
              <h1>Search Documents</h1>
              <p>Find every addable document category. Signed in as {displayName}. Choose a card to upload and verify a new file.</p>
            </div>
            <div className="welcome-figure">⌕</div>
          </div>

          <p className="section-hint">Only unverified categories are shown here so you can quickly spot what to add next.</p>

          <div className="ref-list">
            {unverifiedCatalog.map((item) => (
              <article className="ref-row" key={`${item.category}-${item.title}`}>
                <div className="ref-doc-icon">📄</div>
                <div className="ref-doc-main">
                  <strong>{item.title}</strong>
                  <span>{item.category}</span>
                </div>
                <div className="ref-doc-meta">
                  <span>Status</span>
                  <span>Unverified</span>
                </div>
                <button className="primary-btn sm-btn" onClick={() => navigate(item.route)}>
                  Add
                </button>
              </article>
            ))}
          </div>
        </section>

        <aside className="dashboard-ref-side">
          <div className="mini-stats-grid">
            <article>
              <h3>{unverifiedCatalog.length}</h3>
              <p>Available to add</p>
            </article>
            <article>
              <h3>{verifiedDocs.length}</h3>
              <p>Already verified</p>
            </article>
          </div>

          <section className="stats-card">
            <h3>Activity Pulse</h3>
            <p>Total interactions: {totalVisits}</p>
            <div className="sparkline" aria-hidden="true">
              <span style={{ height: '22%' }} />
              <span style={{ height: '38%' }} />
              <span style={{ height: '42%' }} />
              <span style={{ height: '28%' }} />
              <span style={{ height: '56%' }} />
              <span style={{ height: '44%' }} />
              <span style={{ height: '40%' }} />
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

export default DashboardSearchDocumentsPage

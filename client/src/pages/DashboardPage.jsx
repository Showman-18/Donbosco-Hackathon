import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

function DocCount({ count, category }) {
  if (count === 0) return <p>{category} documents not yet added.</p>
  return <p className="doc-count-badge">{count} document{count > 1 ? 's' : ''} stored</p>
}

function DashboardPage() {
  const navigate = useNavigate()
  const { phone, displayName, aadhaarVerified, vaultDocs, userConsents, resetFlow } = useAuthFlow()

  if (!phone) {
    return <Navigate to="/" replace />
  }

  function handleLogout() {
    resetFlow()
    navigate('/')
  }

  const countFor = (cat) => vaultDocs.filter(d => d.category === cat).length
  const activeConsents = userConsents.filter(c => {
    if (!c.active) return false
    return new Date(c.expiresAt).getTime() > Date.now()
  }).length

  return (
    <div className="dashboard">
      <header className="dash-header">
        <div className="dash-brand">
          <span className="dash-logo">🔐</span>
          <span>CitizenVault</span>
        </div>
        <div className="dash-user">
          <span>{displayName}</span>
          <button className="secondary-btn sm-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="dash-body">
        <h1>Welcome back</h1>
        <p className="dash-sub">Your secure data vault is ready.</p>

        <div className="dash-grid">
          {/* Identity */}
          <article className="dash-card">
            <div className="dash-card-icon">🪪</div>
            <div className="dash-card-content">
              <h3>Identity</h3>
              {aadhaarVerified ? (
                <p className="verified-badge">Aadhaar Verified ✓</p>
              ) : (
                <>
                  <p>Verify your Aadhaar to unlock full access.</p>
                  <button
                    className="primary-btn sm-btn"
                    onClick={() => navigate('/aadhaar/verify')}
                  >
                    Verify Aadhaar
                  </button>
                </>
              )}
            </div>
          </article>

          {/* Education */}
          <article className="dash-card">
            <div className="dash-card-icon">🎓</div>
            <div className="dash-card-content">
              <h3>Education</h3>
              <DocCount count={countFor('Education')} category="Education" />
              <button
                className="primary-btn sm-btn"
                onClick={() => navigate('/vault/education')}
              >
                {countFor('Education') > 0 ? 'Manage' : 'Add Document'}
              </button>
            </div>
          </article>

          {/* Healthcare */}
          <article className="dash-card">
            <div className="dash-card-icon">🏥</div>
            <div className="dash-card-content">
              <h3>Healthcare</h3>
              <DocCount count={countFor('Healthcare')} category="Health" />
              <button
                className="primary-btn sm-btn"
                onClick={() => navigate('/vault/healthcare')}
              >
                {countFor('Healthcare') > 0 ? 'Manage' : 'Add Record'}
              </button>
            </div>
          </article>

          {/* Finance */}
          <article className="dash-card">
            <div className="dash-card-icon">🏦</div>
            <div className="dash-card-content">
              <h3>Finance</h3>
              <DocCount count={countFor('Finance')} category="Finance" />
              <button
                className="primary-btn sm-btn"
                onClick={() => navigate('/vault/finance')}
              >
                {countFor('Finance') > 0 ? 'Manage' : 'Add Document'}
              </button>
            </div>
          </article>

          {/* Employment */}
          <article className="dash-card">
            <div className="dash-card-icon">💼</div>
            <div className="dash-card-content">
              <h3>Employment</h3>
              <DocCount count={countFor('Employment')} category="Employment" />
              <button
                className="primary-btn sm-btn"
                onClick={() => navigate('/vault/employment')}
              >
                {countFor('Employment') > 0 ? 'Manage' : 'Add Document'}
              </button>
            </div>
          </article>

          {/* Consent */}
          <article className="dash-card">
            <div className="dash-card-icon">🤝</div>
            <div className="dash-card-content">
              <h3>Consents</h3>
              {activeConsents > 0
                ? <p className="doc-count-badge">{activeConsents} active consent{activeConsents > 1 ? 's' : ''}</p>
                : <p>Control who can access your data.</p>
              }
              <button
                className="primary-btn sm-btn"
                onClick={() => navigate('/consents')}
              >
                Manage Consents
              </button>
            </div>
          </article>
        </div>
      </main>
    </div>
  )
}

export default DashboardPage

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

function OrganizationLoginPage() {
  const navigate = useNavigate()
  const { loginOrganizationAccount } = useAuthFlow()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const result = loginOrganizationAccount({ email, password })

    if (!result.ok) {
      setError(result.error || 'Unable to login organization account.')
      return
    }

    navigate('/org/dashboard')
  }

  return (
    <main className="landing">
      <section className="org-signup-card">
        <p className="org-badge">Organization Account</p>
        <p className="section-kicker">Secure Sign In</p>
        <h1>Organization Login</h1>
        <p className="dash-sub">
          Sign in with your registered official email and password.
        </p>
        <p className="info-banner">Only approved citizen shares become visible after consent decisions.</p>

        <form className="vault-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="org-login-email">Official Email</label>
            <input
              id="org-login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="hr@organization.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="org-login-password">Password</label>
            <input
              id="org-login-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          {error && <p className="error-msg">{error}</p>}

          <div className="cta-row">
            <button className="primary-btn" type="submit">Login</button>
            <button className="secondary-btn" type="button" onClick={() => navigate('/org/signup')}>
              Create Account
            </button>
            <button className="secondary-btn" type="button" onClick={() => navigate('/')}>Back</button>
          </div>
        </form>
      </section>
    </main>
  )
}

export default OrganizationLoginPage

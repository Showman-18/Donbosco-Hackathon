import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

function OrganizationSignupPage() {
  const navigate = useNavigate()
  const { createOrganizationAccount } = useAuthFlow()

  const [name, setName] = useState('')
  const [sector, setSector] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setError('Password and confirm password do not match.')
      return
    }

    const result = createOrganizationAccount({
      name,
      sector,
      email,
      password,
      description,
    })

    if (!result.ok) {
      setError(result.error || 'Unable to create organization account.')
      return
    }

    navigate('/org/dashboard')
  }

  return (
    <main className="landing">
      <section className="org-signup-card">
        <p className="org-badge">Organization Account</p>
        <p className="section-kicker">Create Profile</p>
        <h1>Create Organization Profile</h1>
        <p className="dash-sub">
          Register your organization to request document access from applicants after citizen consent.
        </p>
        <p className="info-banner">Use official details only. This profile is shown to citizens when they review your request.</p>
        <div className="org-auth-switch">
          <span>Already registered?</span>
          <button className="secondary-btn sm-btn" type="button" onClick={() => navigate('/org/login')}>Login</button>
        </div>

        <form className="vault-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="org-name">Organization Name</label>
            <input
              id="org-name"
              type="text"
              autoComplete="organization"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. NovaTech Systems Pvt Ltd"
            />
          </div>

          <div className="form-group">
            <label htmlFor="org-sector">Sector</label>
            <input
              id="org-sector"
              type="text"
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              placeholder="e.g. IT Services / Banking / Education"
            />
          </div>

          <div className="form-group">
            <label htmlFor="org-email">Official Email</label>
            <input
              id="org-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="hr@organization.com"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="org-password">Password</label>
              <input
                id="org-password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
              />
            </div>
            <div className="form-group">
              <label htmlFor="org-confirm-password">Confirm Password</label>
              <input
                id="org-confirm-password"
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="org-description">What your organization does</label>
            <textarea
              id="org-description"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Briefly describe your organization and why you request user documents."
            />
          </div>

          {error && <p className="error-msg">{error}</p>}

          <div className="cta-row">
            <button className="primary-btn" type="submit">Create Organization Account</button>
            <button className="secondary-btn" type="button" onClick={() => navigate('/')}>Back</button>
          </div>
        </form>
      </section>
    </main>
  )
}

export default OrganizationSignupPage

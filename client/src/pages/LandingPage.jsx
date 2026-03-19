import { useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

function LandingPage() {
  const navigate = useNavigate()
  const { startFromLanding } = useAuthFlow()

  function handleGetStarted() {
    startFromLanding()
    navigate('/auth/phone')
  }

  return (
    <div className="landing-page">
      <header className="landing-topbar" aria-label="Brand">
        <div className="brand-block">
          <span className="brand-logo">CV</span>
          <div>
            <strong>CitizenVault</strong>
            <p>Consent-first digital trust layer</p>
          </div>
        </div>
        <span className="launch-chip">MVP Demo</span>
      </header>

      <section className="landing-hero" aria-label="Intro">
        <div className="hero-copy">
          <p className="tag">India-first document trust infrastructure</p>
          <h1>Share only what is needed. Keep everything else private.</h1>
          <p className="lead">
            A secure bridge between citizens and verified organizations. Documents are requested,
            reviewed, and shared only after explicit approval.
          </p>
          <div className="cta-row">
            <button className="primary-btn" onClick={handleGetStarted}>
              Continue as Citizen
            </button>
            <button className="secondary-btn" onClick={() => navigate('/org/login')}>
              Continue as Organization
            </button>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Platform highlights">
          <h2>Built for trust</h2>
          <ul>
            <li>Field-level, purpose-bound consent</li>
            <li>Encrypted storage with verified issuers</li>
            <li>Org access only after citizen approval</li>
          </ul>
          <div className="hero-metrics">
            <article>
              <strong>&lt; 5s</strong>
              <span>Response target</span>
            </article>
            <article>
              <strong>100%</strong>
              <span>Consent mediated sharing</span>
            </article>
          </div>
        </aside>
      </section>

      <section className="value-strip" aria-label="Value propositions">
        <article>
          <h2>Citizen-first control</h2>
          <p>Every data request is permissioned, time-bound, and purpose-based.</p>
        </article>
        <article>
          <h2>Federated by design</h2>
          <p>Data stays with trusted issuers; the platform orchestrates retrieval.</p>
        </article>
        <article>
          <h2>Encrypted vault</h2>
          <p>Uploaded and issuer-fetched documents are protected end-to-end.</p>
        </article>
      </section>

      <section className="role-strip" aria-label="User roles">
        <article>
          <h3>Citizen Portal</h3>
          <p>Store verified documents, receive requests, approve sharing on your terms.</p>
        </article>
        <article>
          <h3>Organization Portal</h3>
          <p>Request applicant documents, track request status, access only approved records.</p>
        </article>
      </section>

      <section className="flow" aria-label="How it works">
        <h2>How it works</h2>
        <ol>
          <li>Create account with phone OTP and PIN.</li>
          <li>Verify Aadhaar through UIDAI authentication flow.</li>
          <li>Store and fetch documents in your encrypted vault.</li>
          <li>Receive organization access requests.</li>
          <li>Approve only what you want to share.</li>
        </ol>
      </section>
    </div>
  )
}

export default LandingPage

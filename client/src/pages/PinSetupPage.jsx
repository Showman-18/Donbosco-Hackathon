import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

function PinSetupPage() {
  const navigate = useNavigate()
  const {
    phone,
    profileName,
    setProfileName,
    pin,
    setPin,
    confirmPin,
    setConfirmPin,
    error,
    clearError,
    submitPinSetup,
  } = useAuthFlow()

  if (!phone) {
    return <Navigate to="/auth/phone" replace />
  }

  function handleSubmit() {
    const result = submitPinSetup()
    if (result.ok) {
      navigate(result.next)
    }
  }

  return (
    <section className="auth-card">
      <div className="progress-indicator" aria-label="Authentication progress">
        <span className="progress-step done"><span className="progress-dot">1</span> Phone</span>
        <span className="progress-step done"><span className="progress-dot">2</span> OTP</span>
        <span className="progress-step active"><span className="progress-dot">3</span> PIN</span>
      </div>
      <p className="section-kicker">Step 3 of 3</p>
      <h2>Set Your PIN</h2>
      <p>This looks like your first login. Enter your name and create a secure 4 to 6 digit PIN for faster future sign-ins.</p>
      <form
        className="auth-form"
        onSubmit={(event) => {
          event.preventDefault()
          handleSubmit()
        }}
      >
        <label htmlFor="profileName">Your Name</label>
        <input
          id="profileName"
          type="text"
          autoComplete="name"
          value={profileName}
          onChange={(event) => {
            clearError()
            setProfileName(event.target.value)
          }}
          placeholder="Enter your full name"
          maxLength={60}
        />
        <label htmlFor="pin">Set PIN (4-6 digits)</label>
        <input
          id="pin"
          type="password"
          inputMode="numeric"
          autoComplete="new-password"
          value={pin}
          onChange={(event) => {
            clearError()
            setPin(event.target.value)
          }}
          placeholder="Enter PIN"
          maxLength={6}
        />
        <label htmlFor="confirmPin">Confirm PIN</label>
        <input
          id="confirmPin"
          type="password"
          inputMode="numeric"
          autoComplete="new-password"
          value={confirmPin}
          onChange={(event) => {
            clearError()
            setConfirmPin(event.target.value)
          }}
          placeholder="Confirm PIN"
          maxLength={6}
        />
        <p className="helper-text">Avoid using obvious numbers like 1234 or your birth year.</p>
        {error && <p className="error-msg">{error}</p>}
        <div className="cta-row">
          <button type="submit" className="primary-btn">
            Save PIN
          </button>
        </div>
      </form>
    </section>
  )
}

export default PinSetupPage

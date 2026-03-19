import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

function PinLoginPage() {
  const navigate = useNavigate()
  const { phone, pin, setPin, error, clearError, submitPinLogin, displayName } = useAuthFlow()

  if (!phone) {
    return <Navigate to="/auth/phone" replace />
  }

  function handleSubmit() {
    const result = submitPinLogin()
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
      <p className="section-kicker">Welcome Back</p>
      <h2>Enter PIN</h2>
      <p>Welcome back, {displayName}. Enter the PIN you created earlier to continue to your dashboard.</p>
      <form
        className="auth-form"
        onSubmit={(event) => {
          event.preventDefault()
          handleSubmit()
        }}
      >
        <label htmlFor="loginPin">PIN</label>
        <input
          id="loginPin"
          type="password"
          inputMode="numeric"
          autoComplete="current-password"
          value={pin}
          onChange={(event) => {
            clearError()
            setPin(event.target.value)
          }}
          placeholder="Enter your PIN"
          maxLength={6}
        />
        {error && <p className="error-msg">{error}</p>}
        <div className="cta-row">
          <button type="submit" className="primary-btn">
            Login
          </button>
        </div>
      </form>
    </section>
  )
}

export default PinLoginPage

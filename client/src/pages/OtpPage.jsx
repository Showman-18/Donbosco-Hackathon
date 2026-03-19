import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

function OtpPage() {
  const navigate = useNavigate()
  const { phone, otp, setOtp, error, clearError, submitOtp, maskedPhone, profileName, displayName } = useAuthFlow()

  if (!phone) {
    return <Navigate to="/auth/phone" replace />
  }

  function handleSubmit() {
    const result = submitOtp()
    if (result.ok) {
      navigate(result.next)
    }
  }

  return (
    <section className="auth-card">
      <div className="progress-indicator" aria-label="Authentication progress">
        <span className="progress-step done"><span className="progress-dot">1</span> Phone</span>
        <span className="progress-step active"><span className="progress-dot">2</span> OTP</span>
        <span className="progress-step"><span className="progress-dot">3</span> PIN</span>
      </div>
      <p className="section-kicker">{profileName ? `Welcome back, ${displayName}` : 'Step 2 of 3'}</p>
      <h2>Verify OTP</h2>
      <p>Enter the 6 digit code sent to {maskedPhone}. In demo mode, any 6 digit OTP is accepted.</p>
      <form
        className="auth-form"
        onSubmit={(event) => {
          event.preventDefault()
          handleSubmit()
        }}
      >
        <label htmlFor="otp">Enter OTP</label>
        <input
          id="otp"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          value={otp}
          onChange={(event) => {
            clearError()
            setOtp(event.target.value)
          }}
          placeholder="6 digit OTP"
          maxLength={6}
          aria-describedby="otp-help"
        />
        <p id="otp-help" className="helper-text">Tip: You can paste the OTP directly.</p>
        {error && <p className="error-msg">{error}</p>}
        <div className="cta-row">
          <button type="submit" className="primary-btn">
            Verify OTP
          </button>
          <button type="button" className="secondary-btn" onClick={() => navigate('/auth/phone')}>
            Change Phone
          </button>
        </div>
      </form>
    </section>
  )
}

export default OtpPage

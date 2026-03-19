import { useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

function PhonePage() {
  const navigate = useNavigate()
  const { phoneInput, setPhoneInput, error, clearError, submitPhone } = useAuthFlow()

  function handleSubmit() {
    const result = submitPhone()
    if (result.ok) {
      navigate(result.next)
    }
  }

  return (
    <section className="auth-card">
      <div className="progress-indicator" aria-label="Authentication progress">
        <span className="progress-step active"><span className="progress-dot">1</span> Phone</span>
        <span className="progress-step"><span className="progress-dot">2</span> OTP</span>
        <span className="progress-step"><span className="progress-dot">3</span> PIN</span>
      </div>
      <p className="section-kicker">Step 1 of 3</p>
      <h2>Login or Create Account</h2>
      <p>Enter your mobile number to securely start your DigiLocker flow.</p>
      <form
        className="auth-form"
        onSubmit={(event) => {
          event.preventDefault()
          handleSubmit()
        }}
      >
        <label htmlFor="phone">Phone Number</label>
        <input
          id="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          value={phoneInput}
          onChange={(event) => {
            clearError()
            setPhoneInput(event.target.value)
          }}
          placeholder="Enter 10 digit phone number"
          maxLength={10}
          aria-describedby="phone-help"
        />
        <p id="phone-help" className="helper-text">Use the same number linked to your Aadhaar for smooth verification.</p>
        {error && <p className="error-msg">{error}</p>}
        <div className="cta-row">
          <button type="submit" className="primary-btn">
            Continue
          </button>
          <button type="button" className="secondary-btn" onClick={() => navigate('/')}>
            Back
          </button>
        </div>
      </form>
    </section>
  )
}

export default PhonePage

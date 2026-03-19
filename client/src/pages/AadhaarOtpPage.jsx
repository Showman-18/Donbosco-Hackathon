import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

function maskedPhoneDisplay(ph) {
  if (!ph || ph.length < 4) return ph
  return `XXXXXX${ph.slice(-4)}`
}

function AadhaarOtpPage() {
  const navigate = useNavigate()
  const {
    phone,
    aadhaarLinkedPhone,
    aadhaarOtp,
    setAadhaarOtp,
    error,
    clearError,
    submitAadhaarOtp,
  } = useAuthFlow()

  if (!phone) return <Navigate to="/" replace />
  if (!aadhaarLinkedPhone) return <Navigate to="/aadhaar/verify" replace />

  function handleSubmit() {
    const result = submitAadhaarOtp()
    if (result.ok) {
      navigate(result.next)
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') handleSubmit()
  }

  return (
    <section className="auth-card">
      <div className="aadhaar-header">
        <span className="aadhaar-logo">🪪</span>
        <div>
          <h2>Verify Aadhaar OTP</h2>
          <p className="uidai-label">Powered by UIDAI Authentication</p>
        </div>
      </div>

      <div className="linked-phone-box">
        <p className="linked-phone-label">OTP sent to the mobile number linked with your Aadhaar</p>
        <p className="linked-phone-number">{maskedPhoneDisplay(aadhaarLinkedPhone)}</p>
        <p className="meta">For demo purposes, any 6 digit OTP is accepted.</p>
      </div>

      <label htmlFor="aadhaarOtp">Enter OTP</label>
      <input
        id="aadhaarOtp"
        value={aadhaarOtp}
        onChange={(event) => {
          clearError()
          setAadhaarOtp(event.target.value.replace(/\D/g, ''))
        }}
        onKeyDown={handleKeyDown}
        placeholder="6 digit OTP"
        maxLength={6}
        inputMode="numeric"
        autoFocus
      />
      {error && <p className="error-msg">{error}</p>}

      <div className="cta-row">
        <button className="primary-btn" onClick={handleSubmit}>
          Verify &amp; Continue
        </button>
        <button className="secondary-btn" onClick={() => navigate('/aadhaar/verify')}>
          Change Aadhaar
        </button>
      </div>
    </section>
  )
}

export default AadhaarOtpPage

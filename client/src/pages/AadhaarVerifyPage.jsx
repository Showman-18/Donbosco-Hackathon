import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

function AadhaarVerifyPage() {
  const navigate = useNavigate()
  const { phone, aadhaarInput, setAadhaarInput, error, clearError, submitAadhaar } =
    useAuthFlow()

  if (!phone) {
    return <Navigate to="/" replace />
  }

  function handleSubmit() {
    const result = submitAadhaar()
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
          <h2>Aadhaar Verification</h2>
          <p className="uidai-label">Powered by UIDAI Authentication</p>
        </div>
      </div>

      <p>Enter your 12 digit Aadhaar number. We will send an OTP to the mobile number registered with your Aadhaar.</p>

      <label htmlFor="aadhaar">Aadhaar Number</label>
      <input
        id="aadhaar"
        value={aadhaarInput}
        onChange={(event) => {
          clearError()
          setAadhaarInput(event.target.value.replace(/\D/g, ''))
        }}
        onKeyDown={handleKeyDown}
        placeholder="Enter 12 digit Aadhaar number"
        maxLength={12}
        inputMode="numeric"
      />
      {error && <p className="error-msg">{error}</p>}

      <p className="meta">
        Your Aadhaar number is fetched directly from UIDAI. We do not store it in plaintext.
      </p>

      <div className="cta-row">
        <button className="primary-btn" onClick={handleSubmit}>
          Send OTP
        </button>
        <button className="secondary-btn" onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </button>
      </div>
    </section>
  )
}

export default AadhaarVerifyPage

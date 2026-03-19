import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

function AuthSuccessPage() {
  const navigate = useNavigate()
  const { phone, displayName, resetFlow } = useAuthFlow()

  if (!phone) {
    return <Navigate to="/" replace />
  }

  function handleBack() {
    resetFlow()
    navigate('/')
  }

  return (
    <section className="auth-card success-card">
      <h2>Login Successful</h2>
      <p>
        Demo authentication completed for {displayName}. You can continue to
        Aadhaar verification and vault features next.
      </p>
      <div className="cta-row">
        <button className="primary-btn" onClick={handleBack}>
          Back to Landing
        </button>
      </div>
    </section>
  )
}

export default AuthSuccessPage

import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

const BOARDS = [
  { code: 'SSC', label: '10th – State Secondary Board (SSC)' },
  { code: 'HSC', label: '12th – Higher Secondary Board (HSC)' },
]

const CURRENT_YEAR = new Date().getFullYear()
const YEARS = Array.from({ length: 10 }, (_, i) => String(CURRENT_YEAR - i))

export default function EducationPage() {
  const navigate = useNavigate()
  const { phone, vaultDocs, addVaultDoc } = useAuthFlow()

  const [boardCode, setBoardCode] = useState('SSC')
  const [seatNumber, setSeatNumber] = useState('')
  const [year, setYear] = useState(String(CURRENT_YEAR - 1))
  const [loading, setLoading] = useState(false)
  const [formError, setFormError] = useState('')
  const [lastAdded, setLastAdded] = useState(null)

  if (!phone) return <Navigate to="/" replace />

  const eduDocs = vaultDocs.filter(d => d.category === 'Education')

  async function handleFetch(e) {
    e.preventDefault()
    setFormError('')
    if (!seatNumber.trim()) {
      setFormError('Seat / Roll number is required.')
      return
    }
    if (!/^\w{4,20}$/.test(seatNumber.trim())) {
      setFormError('Enter a valid seat number (4–20 alphanumeric characters).')
      return
    }

    setLoading(true)
    // Simulate board API call (850 ms)
    await new Promise(r => setTimeout(r, 900))

    const board = BOARDS.find(b => b.code === boardCode)
    const template = boardCode === 'SSC' ? '10th Marksheet' : '12th Marksheet'
    const issuer = boardCode === 'SSC' ? 'State Secondary Board' : 'State Higher Secondary Board'

    // Deterministic score from seat number seed
    const seed = seatNumber.trim().split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) & 0xfffffff, 7)
    const percentage = (55 + (seed % 4000) / 100).toFixed(2)
    const grade = percentage >= 75 ? 'Distinction' : percentage >= 60 ? 'First Class' : percentage >= 50 ? 'Second Class' : 'Pass'

    const doc = addVaultDoc({
      category: 'Education',
      title: `${template} (${year})`,
      issuedBy: issuer,
      digitallySigned: true,
      fields: {
        boardCode,
        seatNumber: seatNumber.trim(),
        year,
        result: 'PASS',
        percentage,
        grade,
        template,
      },
    })

    setLastAdded(doc)
    setSeatNumber('')
    setLoading(false)
  }

  return (
    <div className="vault-page">
      <header className="vault-header">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>← Dashboard</button>
        <div className="vault-title">
          <span className="vault-icon">🎓</span>
          <h1>Education Vault</h1>
        </div>
      </header>

      <div className="vault-body">
        {/* Fetch form */}
        <section className="vault-card">
          <p className="section-kicker">Verified Fetch Flow</p>
          <h2>Fetch Board Marksheet</h2>
          <p className="vault-sub">Enter your board exam details to fetch your digitally signed marksheet.</p>
          <p className="info-banner">Your marksheet is fetched from a board source simulation and stored as a signed record for request sharing.</p>

          <form className="vault-form" onSubmit={handleFetch}>
            <div className="form-group">
              <label>Board / Class</label>
              <div className="radio-group">
                {BOARDS.map(b => (
                  <label key={b.code} className={`radio-pill ${boardCode === b.code ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="board"
                      value={b.code}
                      checked={boardCode === b.code}
                      onChange={() => setBoardCode(b.code)}
                    />
                    {b.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="seat">Seat / Roll Number</label>
                <input
                  id="seat"
                  type="text"
                  autoComplete="off"
                  placeholder="e.g. MH2301234"
                  value={seatNumber}
                  onChange={e => setSeatNumber(e.target.value)}
                  disabled={loading}
                />
                <span className="inline-note">Use 4 to 20 alphanumeric characters.</span>
              </div>
              <div className="form-group">
                <label htmlFor="year">Exam Year</label>
                <select id="year" value={year} onChange={e => setYear(e.target.value)} disabled={loading}>
                  {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
            </div>

            {formError && <p className="error-msg">{formError}</p>}

            <button className="primary-btn vault-btn" type="submit" disabled={loading}>
              {loading ? 'Fetching from board…' : 'Fetch Marksheet'}
            </button>
          </form>

          {lastAdded && (
            <div className="doc-success-banner">
              ✅ <strong>{lastAdded.title}</strong> fetched &amp; stored in your vault.
              <span className="signed-badge">🔏 Digitally Signed</span>
              <div className="quick-actions">
                <button className="secondary-btn sm-btn" type="button" onClick={() => navigate('/dashboard/vault')}>Open Vault</button>
                <button className="secondary-btn sm-btn" type="button" onClick={() => navigate('/dashboard/requests')}>Review Requests</button>
              </div>
            </div>
          )}
        </section>

        {/* Existing docs */}
        {eduDocs.length > 0 && (
          <section className="vault-card">
            <h2>Your Education Documents ({eduDocs.length})</h2>
            <div className="doc-list">
              {eduDocs.map(doc => (
                <div key={doc.id} className="doc-item">
                  <div className="doc-item-icon">📄</div>
                  <div className="doc-item-body">
                    <strong>{doc.title}</strong>
                    <span className="doc-meta">{doc.issuedBy} &bull; {new Date(doc.addedAt).toLocaleDateString()}</span>
                    {doc.fields && (
                      <div className="doc-fields">
                        <span>Seat: <b>{doc.fields.seatNumber}</b></span>
                        <span>Result: <b>{doc.fields.result}</b></span>
                        <span>Percentage: <b>{doc.fields.percentage}%</b></span>
                        <span>Grade: <b>{doc.fields.grade}</b></span>
                      </div>
                    )}
                  </div>
                  {doc.digitallySigned && <span className="signed-badge">🔏 Signed</span>}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

const DOC_TYPES = [
  'Bank Statement',
  'Income Tax Return (ITR)',
  'Salary Slip',
  'Form 16',
  'PAN Card',
  'Investment Statement',
  'Loan Agreement',
  'Insurance Policy',
]

const CURRENT_YEAR = new Date().getFullYear()
const FIN_YEARS = Array.from({ length: 8 }, (_, i) => {
  const y = CURRENT_YEAR - i
  return `${y - 1}–${y}`
})

export default function FinancePage() {
  const navigate = useNavigate()
  const { phone, vaultDocs, addVaultDoc } = useAuthFlow()

  const [docType, setDocType] = useState(DOC_TYPES[0])
  const [issuerName, setIssuerName] = useState('')
  const [finYear, setFinYear] = useState(FIN_YEARS[0])
  const [accountRef, setAccountRef] = useState('')
  const [formError, setFormError] = useState('')
  const [lastAdded, setLastAdded] = useState(null)

  if (!phone) return <Navigate to="/" replace />

  const financeDocs = vaultDocs.filter(d => d.category === 'Finance')

  function handleAdd(e) {
    e.preventDefault()
    setFormError('')
    if (!issuerName.trim()) {
      setFormError('Bank / issuer name is required.')
      return
    }

    const doc = addVaultDoc({
      category: 'Finance',
      title: `${docType} (${finYear})`,
      issuedBy: issuerName.trim(),
      digitallySigned: false,
      fields: {
        docType,
        issuerName: issuerName.trim(),
        finYear,
        accountRef: accountRef.trim(),
      },
    })

    setLastAdded(doc)
    setIssuerName('')
    setAccountRef('')
  }

  return (
    <div className="vault-page">
      <header className="vault-header">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>← Dashboard</button>
        <div className="vault-title">
          <span className="vault-icon">🏦</span>
          <h1>Finance Vault</h1>
        </div>
      </header>

      <div className="vault-body">
        <section className="vault-card">
          <p className="section-kicker">Financial Records</p>
          <h2>Add Financial Document</h2>
          <p className="vault-sub">Store bank statements, ITR, salary slips, and other financial proofs.</p>
          <p className="info-banner">Use clear issuer names so requests and approvals are easier to review later.</p>

          <form className="vault-form" onSubmit={handleAdd}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="dtype">Document Type</label>
                <select id="dtype" value={docType} onChange={e => setDocType(e.target.value)}>
                  {DOC_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="fyear">Financial Year</label>
                <select id="fyear" value={finYear} onChange={e => setFinYear(e.target.value)}>
                  {FIN_YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="issuer">Bank / Issuer Name</label>
                <input
                  id="issuer"
                  type="text"
                  autoComplete="organization"
                  placeholder="e.g. State Bank of India"
                  value={issuerName}
                  onChange={e => setIssuerName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="accref">Account / Reference No. <span className="optional">(optional)</span></label>
                <input
                  id="accref"
                  type="text"
                  placeholder="e.g. XXXX1234"
                  value={accountRef}
                  onChange={e => setAccountRef(e.target.value)}
                />
              </div>
            </div>

            {formError && <p className="error-msg">{formError}</p>}

            <button className="primary-btn vault-btn" type="submit">Add Document</button>
          </form>

          {lastAdded && (
            <div className="doc-success-banner">
              ✅ <strong>{lastAdded.title}</strong> added to your vault.
              <div className="quick-actions">
                <button className="secondary-btn sm-btn" type="button" onClick={() => navigate('/dashboard/vault')}>Open Vault</button>
                <button className="secondary-btn sm-btn" type="button" onClick={() => navigate('/dashboard/requests')}>See Requests</button>
              </div>
            </div>
          )}
        </section>

        {financeDocs.length > 0 && (
          <section className="vault-card">
            <h2>Your Finance Documents ({financeDocs.length})</h2>
            <div className="doc-list">
              {financeDocs.map(doc => (
                <div key={doc.id} className="doc-item">
                  <div className="doc-item-icon">💳</div>
                  <div className="doc-item-body">
                    <strong>{doc.title}</strong>
                    <span className="doc-meta">{doc.issuedBy} &bull; {new Date(doc.addedAt).toLocaleDateString()}</span>
                    {doc.fields?.accountRef && (
                      <span className="doc-meta">Ref: {doc.fields.accountRef}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

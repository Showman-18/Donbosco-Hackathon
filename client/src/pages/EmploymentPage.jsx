import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

const DOC_TYPES = [
  'Offer Letter',
  'Appointment Letter',
  'Experience Letter',
  'Relieving Letter',
  'Payslip',
  'Increment Letter',
  'Promotion Letter',
  'No Objection Certificate (NOC)',
]

const CURRENT_YEAR = new Date().getFullYear()
const YEARS = Array.from({ length: 15 }, (_, i) => String(CURRENT_YEAR - i))

export default function EmploymentPage() {
  const navigate = useNavigate()
  const { phone, vaultDocs, addVaultDoc } = useAuthFlow()

  const [docType, setDocType] = useState(DOC_TYPES[0])
  const [companyName, setCompanyName] = useState('')
  const [designation, setDesignation] = useState('')
  const [docYear, setDocYear] = useState(String(CURRENT_YEAR))
  const [employeeId, setEmployeeId] = useState('')
  const [formError, setFormError] = useState('')
  const [lastAdded, setLastAdded] = useState(null)

  if (!phone) return <Navigate to="/" replace />

  const empDocs = vaultDocs.filter(d => d.category === 'Employment')

  function handleAdd(e) {
    e.preventDefault()
    setFormError('')
    if (!companyName.trim()) {
      setFormError('Company name is required.')
      return
    }

    const doc = addVaultDoc({
      category: 'Employment',
      title: `${docType} – ${companyName.trim()} (${docYear})`,
      issuedBy: companyName.trim(),
      digitallySigned: false,
      fields: {
        docType,
        companyName: companyName.trim(),
        designation: designation.trim(),
        docYear,
        employeeId: employeeId.trim(),
      },
    })

    setLastAdded(doc)
    setCompanyName('')
    setDesignation('')
    setEmployeeId('')
  }

  return (
    <div className="vault-page">
      <header className="vault-header">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>← Dashboard</button>
        <div className="vault-title">
          <span className="vault-icon">💼</span>
          <h1>Employment Vault</h1>
        </div>
      </header>

      <div className="vault-body">
        <section className="vault-card">
          <p className="section-kicker">Career Documents</p>
          <h2>Add Employment Document</h2>
          <p className="vault-sub">Store offer letters, payslips, experience certificates, and more.</p>
          <p className="info-banner">Employer-issued records can be shared on demand once you approve a request.</p>

          <form className="vault-form" onSubmit={handleAdd}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="edtype">Document Type</label>
                <select id="edtype" value={docType} onChange={e => setDocType(e.target.value)}>
                  {DOC_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="eyear">Year</label>
                <select id="eyear" value={docYear} onChange={e => setDocYear(e.target.value)}>
                  {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="company">Company Name</label>
                <input
                  id="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="e.g. Infosys Limited"
                  value={companyName}
                  onChange={e => setCompanyName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="desig">Designation <span className="optional">(optional)</span></label>
                <input
                  id="desig"
                  type="text"
                  placeholder="e.g. Software Engineer"
                  value={designation}
                  onChange={e => setDesignation(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="empid">Employee ID <span className="optional">(optional)</span></label>
              <input
                id="empid"
                type="text"
                placeholder="e.g. EMP-0042"
                value={employeeId}
                onChange={e => setEmployeeId(e.target.value)}
              />
            </div>

            {formError && <p className="error-msg">{formError}</p>}

            <button className="primary-btn vault-btn" type="submit">Add Document</button>
          </form>

          {lastAdded && (
            <div className="doc-success-banner">
              ✅ <strong>{lastAdded.title}</strong> added to your vault.
              <div className="quick-actions">
                <button className="secondary-btn sm-btn" type="button" onClick={() => navigate('/dashboard/vault')}>Open Vault</button>
                <button className="secondary-btn sm-btn" type="button" onClick={() => navigate('/consents')}>Set Consent Rules</button>
              </div>
            </div>
          )}
        </section>

        {empDocs.length > 0 && (
          <section className="vault-card">
            <h2>Your Employment Documents ({empDocs.length})</h2>
            <div className="doc-list">
              {empDocs.map(doc => (
                <div key={doc.id} className="doc-item">
                  <div className="doc-item-icon">📋</div>
                  <div className="doc-item-body">
                    <strong>{doc.title}</strong>
                    <span className="doc-meta">{doc.issuedBy} &bull; {new Date(doc.addedAt).toLocaleDateString()}</span>
                    {doc.fields?.designation && (
                      <span className="doc-meta">{doc.fields.designation}</span>
                    )}
                    {doc.fields?.employeeId && (
                      <span className="doc-meta">ID: {doc.fields.employeeId}</span>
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

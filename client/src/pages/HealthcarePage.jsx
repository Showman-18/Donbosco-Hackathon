import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuthFlow } from '../context/AuthFlowContext'

const RECORD_TYPES = [
  'Blood Report',
  'Prescription',
  'Vaccination Record',
  'Medical Certificate',
  'Lab Report',
  'Discharge Summary',
  'Radiology / X-Ray',
  'Dental Record',
]

export default function HealthcarePage() {
  const navigate = useNavigate()
  const { phone, vaultDocs, addVaultDoc } = useAuthFlow()

  const [recordType, setRecordType] = useState(RECORD_TYPES[0])
  const [hospitalName, setHospitalName] = useState('')
  const [doctorName, setDoctorName] = useState('')
  const [recordDate, setRecordDate] = useState(new Date().toISOString().slice(0, 10))
  const [notes, setNotes] = useState('')
  const [formError, setFormError] = useState('')
  const [lastAdded, setLastAdded] = useState(null)

  if (!phone) return <Navigate to="/" replace />

  const healthDocs = vaultDocs.filter(d => d.category === 'Healthcare')

  function handleAdd(e) {
    e.preventDefault()
    setFormError('')
    if (!hospitalName.trim()) {
      setFormError('Hospital / Lab name is required.')
      return
    }
    if (!recordDate) {
      setFormError('Record date is required.')
      return
    }

    const doc = addVaultDoc({
      category: 'Healthcare',
      title: `${recordType} – ${hospitalName.trim()}`,
      issuedBy: hospitalName.trim(),
      digitallySigned: false,
      fields: {
        recordType,
        hospitalName: hospitalName.trim(),
        doctorName: doctorName.trim(),
        recordDate,
        notes: notes.trim(),
      },
    })

    setLastAdded(doc)
    setHospitalName('')
    setDoctorName('')
    setNotes('')
    setRecordDate(new Date().toISOString().slice(0, 10))
  }

  return (
    <div className="vault-page">
      <header className="vault-header">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>← Dashboard</button>
        <div className="vault-title">
          <span className="vault-icon">🏥</span>
          <h1>Healthcare Vault</h1>
        </div>
      </header>

      <div className="vault-body">
        <section className="vault-card">
          <p className="section-kicker">Manual Record Upload</p>
          <h2>Add Health Record</h2>
          <p className="vault-sub">Store prescriptions, lab reports, and health certificates securely.</p>
          <p className="info-banner">Add only records you may need to share. You stay in control through consent approvals.</p>

          <form className="vault-form" onSubmit={handleAdd}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="rtype">Record Type</label>
                <select id="rtype" value={recordType} onChange={e => setRecordType(e.target.value)}>
                  {RECORD_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="rdate">Record Date</label>
                <input
                  id="rdate"
                  type="date"
                  value={recordDate}
                  max={new Date().toISOString().slice(0, 10)}
                  onChange={e => setRecordDate(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="hospital">Hospital / Lab Name</label>
                <input
                  id="hospital"
                  type="text"
                  autoComplete="organization"
                  placeholder="e.g. Apollo Hospital"
                  value={hospitalName}
                  onChange={e => setHospitalName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="doctor">Doctor Name <span className="optional">(optional)</span></label>
                <input
                  id="doctor"
                  type="text"
                  placeholder="e.g. Dr. Sharma"
                  value={doctorName}
                  onChange={e => setDoctorName(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="notes">Notes <span className="optional">(optional)</span></label>
              <textarea
                id="notes"
                rows={3}
                placeholder="Diagnosis, medicine, follow-up, etc."
                value={notes}
                onChange={e => setNotes(e.target.value)}
              />
            </div>

            {formError && <p className="error-msg">{formError}</p>}

            <button className="primary-btn vault-btn" type="submit">Add Health Record</button>
          </form>

          {lastAdded && (
            <div className="doc-success-banner">
              ✅ <strong>{lastAdded.title}</strong> added to your vault.
              <div className="quick-actions">
                <button className="secondary-btn sm-btn" type="button" onClick={() => navigate('/dashboard/vault')}>Open Vault</button>
                <button className="secondary-btn sm-btn" type="button" onClick={() => navigate('/consents')}>Manage Consents</button>
              </div>
            </div>
          )}
        </section>

        {healthDocs.length > 0 && (
          <section className="vault-card">
            <h2>Your Health Records ({healthDocs.length})</h2>
            <div className="doc-list">
              {healthDocs.map(doc => (
                <div key={doc.id} className="doc-item">
                  <div className="doc-item-icon">🩺</div>
                  <div className="doc-item-body">
                    <strong>{doc.title}</strong>
                    <span className="doc-meta">{doc.fields?.recordDate} &bull; {doc.issuedBy}</span>
                    {doc.fields?.doctorName && <span className="doc-meta">Dr. {doc.fields.doctorName}</span>}
                    {doc.fields?.notes && <span className="doc-meta doc-notes">{doc.fields.notes}</span>}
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

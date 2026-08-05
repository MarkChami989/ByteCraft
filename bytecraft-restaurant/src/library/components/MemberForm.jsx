import { useState } from 'react'

const emptyForm = { FullName: '', Phone: '', MembershipDate: '' }

// Rendered with a `key` tied to the member being edited (see Members.jsx), so a new
// instance mounts - with fresh initial state - whenever the target member changes.
function toFormState(member) {
  return member
    ? {
        FullName: member.FullName,
        Phone: member.Phone,
        MembershipDate: member.MembershipDate?.slice(0, 10) ?? '',
      }
    : emptyForm
}

function MemberForm({ member, onSave, onCancel }) {
  const [form, setForm] = useState(() => toFormState(member))
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.FullName.trim()) nextErrors.FullName = 'Full name is required'
    if (!form.Phone.trim()) nextErrors.Phone = 'Phone is required'
    if (!form.MembershipDate) nextErrors.MembershipDate = 'Membership date is required'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSave(form)
  }

  return (
    <form className="card card-body mb-4" onSubmit={handleSubmit} noValidate>
      <h5 className="mb-3">{member ? 'Edit Member' : 'Add Member'}</h5>

      <div className="mb-3">
        <label className="form-label">Full Name</label>
        <input
          type="text"
          name="FullName"
          className={`form-control${errors.FullName ? ' is-invalid' : ''}`}
          value={form.FullName}
          onChange={handleChange}
        />
        {errors.FullName && <div className="invalid-feedback">{errors.FullName}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Phone</label>
        <input
          type="text"
          name="Phone"
          className={`form-control${errors.Phone ? ' is-invalid' : ''}`}
          value={form.Phone}
          onChange={handleChange}
        />
        {errors.Phone && <div className="invalid-feedback">{errors.Phone}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Membership Date</label>
        <input
          type="date"
          name="MembershipDate"
          className={`form-control${errors.MembershipDate ? ' is-invalid' : ''}`}
          value={form.MembershipDate}
          onChange={handleChange}
        />
        {errors.MembershipDate && <div className="invalid-feedback">{errors.MembershipDate}</div>}
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          {member ? 'Save Changes' : 'Add Member'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default MemberForm

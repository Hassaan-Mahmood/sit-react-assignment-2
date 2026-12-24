import { useState, useEffect } from 'react'

function StudentForm({ onAdd, editingStudent, onUpdate, onCancelEdit }) {
  const [form, setForm] = useState({
    name: '',
    age: '',
    email: '',
    course: '',
    city: '',
    phone: ''
  })
  const [error, setError] = useState('')

  useEffect(() => {
    if (editingStudent) {
      setForm(editingStudent)
    }
  }, [editingStudent])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (!form.name || !form.age || !form.email || !form.course || !form.city || !form.phone) {
      setError('All fields are required.')
      return
    }

    if (isNaN(form.age) || Number(form.age) <= 0) {
      setError('Age must be a valid number.')
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(form.email)) {
      setError('Please enter a valid email address.')
      return
    }

    setError('')

    if (editingStudent) {
      onUpdate(form)
    } else {
      onAdd(form)
    }

    setForm({ name: '', age: '', email: '', course: '', city: '', phone: '' })
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>{editingStudent ? 'Edit Student' : 'Add Student'}</h2>

      {error && <p className="error">{error}</p>}

      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="age" placeholder="Age" value={form.age} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="course" placeholder="Course" value={form.course} onChange={handleChange} />
      <input name="city" placeholder="City" value={form.city} onChange={handleChange} />
      <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} />

      <button type="submit">{editingStudent ? 'Update Student' : 'Add Student'}</button>

      {editingStudent && (
        <button type="button" className="cancel-btn" onClick={onCancelEdit}>
          Cancel
        </button>
      )}
    </form>
  )
}

export default StudentForm

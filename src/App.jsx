import { useState } from 'react'
import StudentForm from './components/StudentForm.jsx'
import StudentTable from './components/StudentTable.jsx'

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: 'Ali Ahmed',
      age: '20',
      email: 'ali@gmail.com',
      course: 'Web Development',
      city: 'Karachi',
      phone: '03001234567'
    },
    {
      id: 2,
      name: 'Sara Khan',
      age: '19',
      email: 'sara@gmail.com',
      course: 'Graphic Design',
      city: 'Lahore',
      phone: '03211234567'
    }
  ])
  const [search, setSearch] = useState('')
  const [editingStudent, setEditingStudent] = useState(null)

  function addStudent(student) {
    setStudents([...students, { ...student, id: Date.now() }])
  }

  function updateStudent(updatedStudent) {
    setStudents(
      students.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student
      )
    )
    setEditingStudent(null)
  }

  function deleteStudent(id) {
    setStudents(students.filter((student) => student.id !== id))
  }

  const filteredStudents = students.filter((student) => {
    const text = search.toLowerCase()
    return (
      student.name.toLowerCase().includes(text) ||
      student.email.toLowerCase().includes(text) ||
      student.course.toLowerCase().includes(text)
    )
  })

  return (
    <div className="container">
      <h1>Student Management System</h1>
      <p className="total">Total Students: {students.length}</p>

      <StudentForm
        onAdd={addStudent}
        editingStudent={editingStudent}
        onUpdate={updateStudent}
        onCancelEdit={() => setEditingStudent(null)}
      />

      <input
        className="search"
        placeholder="Search by name, email or course"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <StudentTable
        students={filteredStudents}
        onEdit={setEditingStudent}
        onDelete={deleteStudent}
      />
    </div>
  )
}

export default App

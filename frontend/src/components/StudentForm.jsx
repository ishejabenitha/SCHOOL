import { useState } from 'react'
import axios from 'axios'

function StudentForm() {
  const [form, setForm] = useState({ studentName: '', studentId: '', studentMarks: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/api/students', {
        ...form,
        studentMarks: Number(form.studentMarks)
      })
      setForm({ studentName: '', studentId: '', studentMarks: '' })
      window.location.reload()
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving student')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 flex flex-wrap gap-4">
      <input
        name="studentName"
        placeholder="Student Name"
        value={form.studentName}
        onChange={handleChange}
        required
        className="flex-1 min-w-[150px] px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
      />
      <input
        name="studentId"
        placeholder="Student ID"
        value={form.studentId}
        onChange={handleChange}
        required
        className="flex-1 min-w-[150px] px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
      />
      <input
        name="studentMarks"
        type="number"
        placeholder="Marks"
        value={form.studentMarks}
        onChange={handleChange}
        required
        min="0"
        max="100"
        className="flex-1 min-w-[150px] px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
      />
      <button
        type="submit"
        className="px-6 py-2 bg-gray-900 text-white rounded-md font-semibold hover:bg-gray-800 transition cursor-pointer"
      >
        Add Student
      </button>
    </form>
  )
}

export default StudentForm

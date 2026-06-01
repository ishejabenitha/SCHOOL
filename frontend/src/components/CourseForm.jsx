import { useState } from 'react'
import axios from 'axios'

function CourseForm() {
  const [form, setForm] = useState({ courseId: '', courseName: '', courseModule: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/api/courses', form)
      setForm({ courseId: '', courseName: '', courseModule: '' })
      window.location.reload()
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving course')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 flex flex-wrap gap-4">
      <input
        name="courseId"
        placeholder="Course ID"
        value={form.courseId}
        onChange={handleChange}
        required
        className="flex-1 min-w-[150px] px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
      />
      <input
        name="courseName"
        placeholder="Course Name"
        value={form.courseName}
        onChange={handleChange}
        required
        className="flex-1 min-w-[150px] px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
      />
      <input
        name="courseModule"
        placeholder="Course Module"
        value={form.courseModule}
        onChange={handleChange}
        required
        className="flex-1 min-w-[150px] px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
      />
      <button
        type="submit"
        className="px-6 py-2 bg-gray-900 text-white rounded-md font-semibold hover:bg-gray-800 transition cursor-pointer"
      >
        Add Course
      </button>
    </form>
  )
}

export default CourseForm

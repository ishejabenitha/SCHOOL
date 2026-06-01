import { useState, useEffect } from 'react'
import axios from 'axios'

function CourseList() {
  const [courses, setCourses] = useState([])
  const [editing, setEditing] = useState(null)
  const [editForm, setEditForm] = useState({})

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const res = await axios.get('/api/courses')
      setCourses(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/courses/${id}`)
      fetchCourses()
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting course')
    }
  }

  const startEdit = (course) => {
    setEditing(course._id)
    setEditForm({
      courseId: course.courseId,
      courseName: course.courseName,
      courseModule: course.courseModule
    })
  }

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value })
  }

  const saveEdit = async (id) => {
    try {
      await axios.put(`/api/courses/${id}`, editForm)
      setEditing(null)
      fetchCourses()
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating course')
    }
  }

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-900 text-white">
            <th className="px-4 py-3 text-left text-sm font-semibold">Course ID</th>
            <th className="px-4 py-3 text-left text-sm font-semibold">Course Name</th>
            <th className="px-4 py-3 text-left text-sm font-semibold">Module</th>
            <th className="px-4 py-3 text-left text-sm font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <tr key={c._id} className="border-b border-gray-100 hover:bg-gray-50 transition">
              {editing === c._id ? (
                <>
                  <td className="px-4 py-3">
                    <input name="courseId" value={editForm.courseId} onChange={handleEditChange}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
                  </td>
                  <td className="px-4 py-3">
                    <input name="courseName" value={editForm.courseName} onChange={handleEditChange}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
                  </td>
                  <td className="px-4 py-3">
                    <input name="courseModule" value={editForm.courseModule} onChange={handleEditChange}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
                  </td>
                  <td className="px-4 py-3 flex gap-2">
                    <button onClick={() => saveEdit(c._id)}
                      className="px-3 py-1 bg-green-600 text-white rounded text-xs font-medium hover:bg-green-700 transition cursor-pointer">
                      Save
                    </button>
                    <button onClick={() => setEditing(null)}
                      className="px-3 py-1 bg-gray-500 text-white rounded text-xs font-medium hover:bg-gray-600 transition cursor-pointer">
                      Cancel
                    </button>
                  </td>
                </>
              ) : (
                <>
                  <td className="px-4 py-3 text-sm text-gray-800">{c.courseId}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{c.courseName}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{c.courseModule}</td>
                  <td className="px-4 py-3 flex gap-2">
                    <button onClick={() => handleDelete(c._id)}
                      className="px-3 py-1 bg-red-600 text-white rounded text-xs font-medium hover:bg-red-700 transition cursor-pointer">
                      Delete
                    </button>
                    <button onClick={() => startEdit(c)}
                      className="px-3 py-1 bg-indigo-600 text-white rounded text-xs font-medium hover:bg-indigo-700 transition cursor-pointer">
                      Edit
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default CourseList

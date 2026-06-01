import { useState, useEffect } from 'react'
import axios from 'axios'

function StudentList() {
  const [students, setStudents] = useState([])
  const [editing, setEditing] = useState(null)
  const [editForm, setEditForm] = useState({})

  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      const res = await axios.get('/api/students')
      setStudents(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/students/${id}`)
      fetchStudents()
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting student')
    }
  }

  const startEdit = (student) => {
    setEditing(student._id)
    setEditForm({
      studentName: student.studentName,
      studentId: student.studentId,
      studentMarks: student.studentMarks
    })
  }

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value })
  }

  const saveEdit = async (id) => {
    try {
      await axios.put(`/api/students/${id}`, {
        ...editForm,
        studentMarks: Number(editForm.studentMarks)
      })
      setEditing(null)
      fetchStudents()
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating student')
    }
  }

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-900 text-white">
            <th className="px-4 py-3 text-left text-sm font-semibold">Name</th>
            <th className="px-4 py-3 text-left text-sm font-semibold">Student ID</th>
            <th className="px-4 py-3 text-left text-sm font-semibold">Marks</th>
            <th className="px-4 py-3 text-left text-sm font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id} className="border-b border-gray-100 hover:bg-gray-50 transition">
              {editing === s._id ? (
                <>
                  <td className="px-4 py-3">
                    <input name="studentName" value={editForm.studentName} onChange={handleEditChange}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
                  </td>
                  <td className="px-4 py-3">
                    <input name="studentId" value={editForm.studentId} onChange={handleEditChange}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
                  </td>
                  <td className="px-4 py-3">
                    <input name="studentMarks" type="number" value={editForm.studentMarks} onChange={handleEditChange}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
                  </td>
                  <td className="px-4 py-3 flex gap-2">
                    <button onClick={() => saveEdit(s._id)}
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
                  <td className="px-4 py-3 text-sm text-gray-800">{s.studentName}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{s.studentId}</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{s.studentMarks}</td>
                  <td className="px-4 py-3 flex gap-2">
                    <button onClick={() => handleDelete(s._id)}
                      className="px-3 py-1 bg-red-600 text-white rounded text-xs font-medium hover:bg-red-700 transition cursor-pointer">
                      Delete
                    </button>
                    <button onClick={() => startEdit(s)}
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

export default StudentList

import { useState, useEffect } from 'react'
import axios from 'axios'

function Report({ user }) {
  const [data, setData] = useState(null)

  useEffect(() => {
    fetchReport()
  }, [])

  const fetchReport = async () => {
    try {
      const res = await axios.get('/api/report', {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      setData(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const handlePrint = () => window.print()

  if (!data) return <p className="text-center text-gray-500 py-10 text-lg">Loading report...</p>

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900"> Report</h2>
        
      </div>


      <div className="mb-8">
        <h3 className="text-lg font-bold text-gray-900 mb-3">Students ({data.totalStudents})</h3>
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="px-4 py-3 text-left font-semibold">Name</th>
                <th className="px-4 py-3 text-left font-semibold">ID</th>
                <th className="px-4 py-3 text-left font-semibold">Marks</th>
                <th className="px-4 py-3 text-left font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.students.map((s) => (
                <tr key={s._id} className="border-b border-gray-100">
                  <td className="px-4 py-2.5 text-gray-800">{s.studentName}</td>
                  <td className="px-4 py-2.5 text-gray-800">{s.studentId}</td>
                  <td className="px-4 py-2.5 text-gray-800">{s.studentMarks}</td>
                  <td className="px-4 py-2.5">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${s.studentMarks >= 40 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {s.studentMarks >= 40 ? 'Pass' : 'Fail'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-3">Courses ({data.totalCourses})</h3>
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="px-4 py-3 text-left font-semibold">ID</th>
                <th className="px-4 py-3 text-left font-semibold">Name</th>
                <th className="px-4 py-3 text-left font-semibold">Module</th>
              </tr>
            </thead>
            <tbody>
              {data.courses.map((c) => (
                <tr key={c._id} className="border-b border-gray-100">
                  <td className="px-4 py-2.5 text-gray-800">{c.courseId}</td>
                  <td className="px-4 py-2.5 text-gray-800">{c.courseName}</td>
                  <td className="px-4 py-2.5 text-gray-800">{c.courseModule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Report

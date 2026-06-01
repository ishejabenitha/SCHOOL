import { useState, useEffect } from 'react'
import axios from 'axios'

function Dashboard({ user }) {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const res = await axios.get('/api/dashboard', {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      setStats(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  if (!stats) {
    return <p className="text-center text-gray-500 py-10 text-lg">Loading dashboard...</p>
  }

  const cards = [
    { value: stats.totalStudents, label: 'Total Students' },
    { value: stats.totalCourses, label: 'Total Courses' },
    { value: stats.averageMarks, label: 'Average Marks' },
    { value: stats.topStudent || 'N/A', label: 'Top Student' },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div key={card.label} className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center gap-2">
            <span className="text-3xl font-bold text-gray-900">{card.value}</span>
            <span className="text-sm text-gray-500 uppercase tracking-wide">{card.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard

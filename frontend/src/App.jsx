import { useState } from 'react'
import Login from './components/Login'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Dashboard from './components/Dashboard'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'
import CourseForm from './components/CourseForm'
import CourseList from './components/CourseList'
import Report from './components/Report'

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('schoolUser')
    return saved ? JSON.parse(saved) : null
  })
  const [tab, setTab] = useState('dashboard')

  const handleLogin = (userData) => {
    localStorage.setItem('schoolUser', JSON.stringify(userData))
    setUser(userData)
  }

  const handleLogout = () => {
    localStorage.removeItem('schoolUser')
    setUser(null)
  }

  if (!user) return <Login onLogin={handleLogin} />

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar user={user} tab={tab} onTabChange={setTab} onLogout={handleLogout} />
      <main className="flex-1 max-w-7xl mx-auto w-full p-6">
        {tab === 'dashboard' && <Dashboard user={user} />}
        {tab === 'students' && (
          <div className="flex flex-col gap-6">
            <StudentForm />
            <StudentList />
          </div>
        )}
        {tab === 'courses' && (
          <div className="flex flex-col gap-6">
            <CourseForm />
            <CourseList />
          </div>
        )}
        {tab === 'report' && <Report user={user} />}
      </main>
      <Footer />
    </div>
  )
}

export default App

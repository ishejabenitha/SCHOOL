import { useState } from 'react'
import axios from 'axios'

function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [registering, setRegistering] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const endpoint = registering ? '/api/auth/register' : '/api/auth/login'
    try {
      const res = await axios.post(endpoint, { username, password })
      onLogin(res.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-2">School Management</h1>
        <h2 className="text-lg text-center text-gray-500 mb-6 font-medium">
          {registering ? 'Create an Account' : 'Sign In'}
        </h2>
        {error && (
          <p className="text-red-600 text-sm text-center mb-4 bg-red-50 py-2 rounded-lg">{error}</p>
        )}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
          />
          <button
            type="submit"
            className="w-full py-2.5 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition cursor-pointer"
          >
            {registering ? 'Register' : 'Login'}
          </button>
        </form>
        <p
          className="mt-4 text-sm text-indigo-600 cursor-pointer hover:underline text-center"
          onClick={() => { setRegistering(!registering); setError('') }}
        >
          {registering ? 'Already have an account? Sign in' : "Don't have an account? Register"}
        </p>
      </div>
    </div>
  )
}

export default Login

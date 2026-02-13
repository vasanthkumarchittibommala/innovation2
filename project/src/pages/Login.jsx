import { useState } from 'react'
import { authAPI } from '../services/api'
import './Auth.css'

export default function Login({ onBack, onSwitchToSignup, onSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await authAPI.login(email, password)
      // Save token and user data
      if (response.token) {
        localStorage.setItem('token', response.token)
      }
      if (response.user) {
        localStorage.setItem('user', JSON.stringify(response.user))
      }
      // Redirect to home
      onSuccess?.()
    } catch (err) {
      setError(err.response?.data?.detail || err.response?.data?.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page auth-page--login">
      <div className="auth-bg-glows" aria-hidden="true">
        <div className="auth-orb auth-orb-1" />
        <div className="auth-orb auth-orb-2" />
      </div>
      <div className="auth-card auth-card-locked">
        <div className="auth-lock-badge">
          <span className="auth-lock-icon" aria-hidden="true">🔒</span>
          <span>Secure Login</span>
        </div>
        <h1 className="auth-title">Welcome back</h1>
        <p className="auth-subtitle">Sign in to access your GenFarm dashboard</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="auth-error">{error}</div>}
          <label className="auth-label">
            Email or mobile
            <input
              type="text"
              className="auth-input"
              placeholder="Enter email or phone"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="username"
            />
          </label>
          <label className="auth-label">
            Password
            <input
              type="password"
              className="auth-input"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </label>
          <button type="submit" disabled={loading} className="auth-submit btn-primary btn-animated">
            {loading ? 'Signing in...' : 'Sign in'}
            {!loading && <span className="btn-arrow">→</span>}
          </button>
        </form>
        <p className="auth-footer">
          Don’t have an account?{' '}
          <button type="button" className="auth-link" onClick={onSwitchToSignup}>
            Sign up
          </button>
        </p>
      </div>
    </div>
  )
}

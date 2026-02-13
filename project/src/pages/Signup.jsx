import { useState } from 'react'
import { authAPI } from '../services/api'
import './Auth.css'

export default function Signup({ onBack, onSwitchToLogin, onSuccess }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await authAPI.signup({ name, email, mobile, password })
      // Account created - redirect to login or home
      if (response.message) {
        alert('Account created successfully! Please login.')
        onSwitchToLogin()
      } else {
        onSuccess?.()
      }
    } catch (err) {
      setError(err.response?.data?.detail || err.response?.data?.message || 'Signup failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page auth-page--signup">
      <div className="auth-bg-glows" aria-hidden="true">
        <div className="auth-orb auth-orb-1" />
        <div className="auth-orb auth-orb-2" />
      </div>
      <div className="auth-card auth-card-locked">
        <div className="auth-lock-badge">
          <span className="auth-lock-icon" aria-hidden="true">🔐</span>
          <span>Secure Sign Up</span>
        </div>
        <h1 className="auth-title">Create account</h1>
        <p className="auth-subtitle">Join GenFarm and get AI-powered farming insights</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="auth-error">{error}</div>}
          <label className="auth-label">
            Full name
            <input
              type="text"
              className="auth-input"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
            />
          </label>
          <label className="auth-label">
            Email
            <input
              type="email"
              className="auth-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </label>
          <label className="auth-label">
            Mobile number
            <input
              type="tel"
              className="auth-input"
              placeholder="10-digit mobile number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              required
              autoComplete="tel"
            />
          </label>
          <label className="auth-label">
            Password
            <input
              type="password"
              className="auth-input"
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
            />
          </label>
          <button type="submit" disabled={loading} className="auth-submit btn-primary btn-animated">
            {loading ? 'Creating account...' : 'Create account'}
            {!loading && <span className="btn-arrow">→</span>}
          </button>
        </form>
        <p className="auth-footer">
          Already have an account?{' '}
          <button type="button" className="auth-link" onClick={onSwitchToLogin}>
            Login
          </button>
        </p>
      </div>
    </div>
  )
}

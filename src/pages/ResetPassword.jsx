import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff, CircleCheck } from 'lucide-react'

function ResetPassword() {
  const [params] = useSearchParams()
  const token = params.get('token') // comes from the link in the email

  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('http://localhost:5000/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      })

      if (response.ok) {
        setDone(true)
      } else {
        const data = await response.json()
        setError(data.error || 'Failed to reset password.')
      }
    } catch (err) {
      setError('Connection error. Is the server running?')
    } finally {
      setLoading(false)
    }
  }

  // Opened without a token, so the link is not valid
  if (!token) {
    return (
      <div className='auth-page'>
        <div className='auth-card'>
          <Link to='/' className='auth-logo'>MOBOSEN</Link>
          <div className='auth-heading'>
            <h2>This link is not valid</h2>
            <p className='muted small'>The reset link is missing, expired, or has already been used.</p>
          </div>
          <Link to='/forgot-password' className='btn btn-primary auth-submit'>Request a new link</Link>
        </div>
      </div>
    )
  }

  if (done) {
    return (
      <div className='auth-page'>
        <div className='auth-card'>
          <Link to='/' className='auth-logo'>MOBOSEN</Link>
          <div className='auth-heading'>
            <CircleCheck size={32} strokeWidth={1.5} />
            <h2>Password updated</h2>
            <p className='muted small'>You can now sign in with your new password.</p>
          </div>
          <Link to='/login' className='btn btn-primary auth-submit'>Go to sign in</Link>
        </div>
      </div>
    )
  }

  return (
    <div className='auth-page'>
      <div className='auth-card'>
        <Link to='/' className='auth-logo'>MOBOSEN</Link>

        <div className='auth-heading'>
          <p className='label'>Account</p>
          <h2>Set a new password</h2>
          <p className='muted small'>Choose a password with at least 8 characters.</p>
        </div>

        <form className='auth-form' onSubmit={handleSubmit} noValidate>
          <div className='field'>
            <label htmlFor='password'>New password</label>
            <div className='password-wrap'>
              <input
                id='password'
                type={showPassword ? 'text' : 'password'}
                autoComplete='new-password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder='At least 8 characters'
              />
              <button
                type='button'
                className='password-toggle'
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={20} strokeWidth={1.5} /> : <Eye size={20} strokeWidth={1.5} />}
              </button>
            </div>
          </div>

          <div className='field'>
            <label htmlFor='confirm'>Confirm new password</label>
            <input
              id='confirm'
              type={showPassword ? 'text' : 'password'}
              autoComplete='new-password'
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder='Type it again'
            />
          </div>

          {error && <p className='form-error' role='alert'>{error}</p>}

          <button type='submit' className='btn btn-primary auth-submit' disabled={loading}>
            {loading ? 'Saving…' : 'Update password'}
          </button>
        </form>

        <p className='small muted auth-switch'>
          <Link to='/login' className='accent-link'>Back to sign in</Link>
        </p>
      </div>
    </div>
  )
}

export default ResetPassword
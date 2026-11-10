import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setError('Please fill in all fields.')
      return
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)
    // TODO: replace with Supabase later:
    // const { error } = await supabase.auth.signUp({
    //   email: form.email,
    //   password: form.password,
    //   options: { data: { full_name: form.name } },
    // })
    await new Promise((r) => setTimeout(r, 600))
    setLoading(false)

    setError('Sign up is not connected yet. Backend coming soon.')
  }

  return (
    <div className='auth-page'>
      <div className='auth-card'>
        <Link to='/' className='auth-logo'>MOBOSEN</Link>

        <div className='auth-heading'>
          {/* <p className='label'>Account</p> */}
          <h2>Create your account</h2>
          <p className='muted small'>Track orders and check out faster next time.</p>
        </div>

        <form className='auth-form' onSubmit={handleSubmit} noValidate>
          <div className='field'>
            <label htmlFor='name'>Full name</label>
            <input id='name' type='text' autoComplete='name' value={form.name} onChange={update('name')} />
          </div>

          <div className='field'>
            <label htmlFor='email'>Email</label>
            <input id='email' type='email' autoComplete='email' value={form.email} onChange={update('email')} />
          </div>

          <div className='field'>
            <label htmlFor='password'>Password</label>
            <div className='password-wrap'>
              <input
                id='password'
                type={showPassword ? 'text' : 'password'}
                autoComplete='new-password'
                value={form.password}
                onChange={update('password')}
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
            <label htmlFor='confirm'>Confirm password</label>
            <input
              id='confirm'
              type={showPassword ? 'text' : 'password'}
              autoComplete='new-password'
              value={form.confirm}
              onChange={update('confirm')}
            />
          </div>

          {error && <p className='form-error' role='alert'>{error}</p>}

          <button type='submit' className='btn btn-primary auth-submit' disabled={loading}>
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className='small muted auth-switch'>
          Already have an account? <Link to='/login' className='accent-link'>Sign in</Link>
        </p>
      </div>
    </div>
  )
}

export default Register
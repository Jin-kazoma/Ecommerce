import { Navigate, useLocation } from 'react-router-dom'
import { getUser } from '../utils/auth'

// Wrap a page with this so only the right people can open it.
//   <RequireAuth>                 -> any logged-in user
//   <RequireAuth role='ADMIN'>    -> admin only
function RequireAuth({ role, children }) {
  const user = getUser()
  const location = useLocation()

  if (!user) {
    const loginPath = role === 'ADMIN' ? '/admin/login' : '/login'
    return <Navigate to={loginPath} state={{ from: location }} replace />
  }

  if (role && user.role !== role) {
    return <Navigate to='/' replace />
  }

  return children
}

export default RequireAuth
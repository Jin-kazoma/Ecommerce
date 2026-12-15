// import { useState } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { Eye, EyeOff } from "lucide-react";
// import { saveUser } from "../utils/auth";

// function Login({ role = "customer" }) {
//   const isAdmin = role === "admin";
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//   e.preventDefault()
//   setError('')

//   if (!email.trim() || !password) {
//     setError('Please enter your email and password.')
//     return
//   }

//   setLoading(true)

//   // REAL API LOGIN
//   await fetch('/api/auth/login', {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify({ email: email.trim(), password }),
//   })
//   .then((res) => res.json())
//   .then((data) => {
//     if (data.ok) {
//       saveUser({
//         id: data.user.email,
//         name: isAdmin ? 'Admin' : data.user.email.split('@')[0],
//         email: data.user.email,
//         role: data.user.role,
//       })
//       navigate(location.state?.from?.pathname || (isAdmin ? '/admin' : '/'))
//     } else {
//       setError(data.error || 'Login failed. Please try again.')
//     }
//   })
//   .catch((err) => {
//     setError('Connection error. Is the server running?')
//   })

//   setLoading(false)
// }
//     saveUser({
//       id: email.trim().toLowerCase(),
//       name: isAdmin ? "Admin" : email.split("@")[0],
//       email: email.trim().toLowerCase(),
//       role: isAdmin ? "ADMIN" : "CUSTOMER",
//     });

//     navigate(location.state?.from?.pathname || (isAdmin ? "/admin" : "/"));
//   };

//   return (
//     <div className="auth-page">
//       <div className="auth-card">
//         <Link to="/" className="auth-logo">
//           MOBOSEN
//         </Link>

//         <div className="auth-heading">
//           <p className="label">{isAdmin ? "Admin" : "Account"}</p>
//           <h2>{isAdmin ? "Admin sign in" : "Welcome back"}</h2>
//           <p className="muted small">
//             {isAdmin
//               ? "For store owners only. Manage phones and orders."
//               : "Sign in to see your orders and check out faster."}
//           </p>
//         </div>

//         <form className="auth-form" onSubmit={handleSubmit} noValidate>
//           <div className="field">
//             <label htmlFor="email">Email</label>
//             <input
//               id="email"
//               type="email"
//               autoComplete="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="you@example.com"
//             />
//           </div>

//           <div className="field">
//             <label htmlFor="password">Password</label>
//             <div className="password-wrap">
//               <input
//                 id="password"
//                 type={showPassword ? "text" : "password"}
//                 autoComplete="current-password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Your password"
//               />
//               <button
//                 type="button"
//                 className="password-toggle"
//                 onClick={() => setShowPassword((s) => !s)}
//                 aria-label={showPassword ? "Hide password" : "Show password"}
//               >
//                 {showPassword ? (
//                   <EyeOff size={20} strokeWidth={1.5} />
//                 ) : (
//                   <Eye size={20} strokeWidth={1.5} />
//                 )}
//               </button>
//             </div>
//           </div>

//           {!isAdmin && (
//             <div className="auth-row">
//               <span />
//               <Link to="/forgot-password" className="small accent-link">
//                 Forgot password?
//               </Link>
//             </div>
//           )}

//           {error && (
//             <p className="form-error" role="alert">
//               {error}
//             </p>
//           )}

//           <button
//             type="submit"
//             className="btn btn-primary auth-submit"
//             disabled={loading}
//           >
//             {loading ? "Signing in…" : "Sign in"}
//           </button>
//         </form>

//         {isAdmin ? (
//           <p className="small muted auth-switch">
//             <Link to="/" className="accent-link">
//               Back to store
//             </Link>
//           </p>
//         ) : (
//           <p className="small muted auth-switch">
//             New to Mobosen?{" "}
//             <Link to="/register" className="accent-link">
//               Create an account
//             </Link>
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Login;


import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
// import { saveUser } from "../utils/auth";
import { saveSession } from '../utils/auth'

function Login({ role = "customer" }) {
  const isAdmin = role === "admin";
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }

    setLoading(true)

    // REAL API LOGIN
    await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email: email.trim(), password }),
    })
    .then((res) => res.json())
    .then((data) => {
      if (data.ok) {
        saveSession(data)
        // saveUser({
        //   id: data.user.email,
        //   name: isAdmin ? 'Admin' : data.user.email.split('@')[0],
        //   email: data.user.email,
        //   role: data.user.role,
        // })
        navigate(location.state?.from?.pathname || (isAdmin ? '/admin' : '/'))
      } else {
        setError(data.error || 'Login failed. Please try again.')
      }
    })
    .catch((err) => {
      setError('Connection error. Is the server running?')
    })

    setLoading(false)
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-logo">
          MOBOSEN
        </Link>

        <div className="auth-heading">
          <p className="label">{isAdmin ? "Admin" : "Account"}</p>
          <h2>{isAdmin ? "Admin sign in" : "Welcome back"}</h2>
          <p className="muted small">
            {isAdmin
              ? "For store owners only. Manage phones and orders."
              : "Sign in to see your orders and check out faster."}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <div className="password-wrap">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff size={20} strokeWidth={1.5} />
                ) : (
                  <Eye size={20} strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>

          {!isAdmin && (
            <div className="auth-row">
              <span />
              <Link to="/forgot-password" className="small accent-link">
                Forgot password?
              </Link>
            </div>
          )}

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary auth-submit"
            disabled={loading}
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        {isAdmin ? (
          <p className="small muted auth-switch">
            <Link to="/" className="accent-link">
              Back to store
            </Link>
          </p>
        ) : (
          <p className="small muted auth-switch">
            New to Mobosen? {" "}
            <Link to="/register" className="accent-link">
              Create an account
            </Link>
          </p>
        )}
      </div>
    </div>
  )
}

export default Login;
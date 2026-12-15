// // Temporary login state (browser localStorage).
// // The Login page calls saveUser() after a successful login.
// // Later, the same shape comes from the API: { id, name, email, role }
// // where role is 'ADMIN' or 'CUSTOMER' (same as users.role in the database).
// const KEY = 'mobosen_user'

// export function getUser() {
//   try {
//     return JSON.parse(localStorage.getItem(KEY)) || null
//   } catch {
//     return null
//   }
// }

// export function saveUser(user) {
//   try {
//     localStorage.setItem(KEY, JSON.stringify(user))
//   } catch {
//     /* storage blocked, ignore */
//   }
// }

// export function logout() {
//   try {
//     localStorage.removeItem(KEY)
//   } catch {
//     /* ignore */
//   }
// }

const KEY = 'mobosen_user'
const TOKEN_KEY = 'mobosen_token'

export function getUser() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || null
  } catch {
    return null
  }
}

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

export function saveUser(user) {
  try {
    localStorage.setItem(KEY, JSON.stringify(user))
  } catch {
    /* storage blocked, ignore */
  }
}

// data = the server reply: { token, user: { user_id, full_name, email, role } }
// (a flat reply like { id, full_name, email, role, token } also works)
export function saveSession(data) {
  const u = data.user ?? data
  saveUser({
    id: u.id ?? u.user_id,
    name: u.name ?? u.full_name,
    email: u.email,
    role: u.role,
  })
  if (data.token) {
    try {
      localStorage.setItem(TOKEN_KEY, data.token)
    } catch {
      /* ignore */
    }
  }
}

export function logout() {
  try {
    localStorage.removeItem(KEY)
    localStorage.removeItem(TOKEN_KEY)
  } catch {
    /* ignore */
  }
}
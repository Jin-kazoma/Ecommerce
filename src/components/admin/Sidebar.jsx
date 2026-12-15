// import { useLocation, useNavigate } from 'react-router-dom'
// import { logout } from '../../utils/auth'
// import { X, User, LogOut, Home, Settings, Shield } from 'lucide-react'

// function Sidebar({ isOpen, setIsOpen, user }) {
//   const navigate = useNavigate()
//   const location = useLocation()
//   const activeLink = location.pathname === '/admin' ? 'dashboard' :
//                     location.pathname === '/admin/products' ? 'products' :
//                     location.pathname === '/admin/orders' ? 'orders' : 'dashboard'

//   const navItems = [
//     { href: '/admin', title: 'Dashboard', icon: Home },
//     { href: '/admin/products', title: 'Products', icon: User },
//     { href: '/admin/orders', title: 'Orders', icon: Shield },
//   ]

//   const handleLogout = () => {
//     logout()
//     navigate('/admin/login')
//   }

//   return (
//     <aside className='admin-sidebar' style={{
//       width: '240px',
//       height: 'calc(100vh - 96px)',
//       background: '#FFFFFF',
//       position: 'fixed',
//       left: isOpen ? '0' : '-240px',
//       top: '96px',
//       bottom: 0,
//       transition: 'left 0.3s ease',
//       boxShadow: '2px 0 5px rgba(0,0,0,0.1)',
//       zIndex: 100,
//       display: 'flex',
//       flexDirection: 'column',
//     }}>
//       <div className='sidebar-header' style={{
//         padding: '24px',
//         borderBottom: '1px solid #E5E5E2',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'space-between',
//       }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//           <div style={{ width: 40, height: 40, background: '#F2F2EF', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//             {user?.name ? user.name.split(' ')[0][0] : 'A'}
//           </div>
//           <span style={{ fontWeight: '500', color: '#111111' }}>Admin</span>
//         </div>
//         <button
//           type='button'
//           onClick={() => setIsOpen(false)}
//           style={{
//             width: 32, height: 32, background: 'none', border: 'none',
//             cursor: 'pointer', color: '#6B6B66', display: 'flex', alignItems: 'center', justifyContent: 'center',
//           }}
//         >
//           <X size={20} strokeWidth={1.5} />
//         </button>
//       </div>

//       <nav className='sidebar-nav' style={{ flex: 1, padding: '24px 0' }}>
//         {navItems.map((item) => (
//           <div
//             key={item.href}
//             style={{
//               padding: '12px 24px',
//               color: item.href === location.pathname ? '#8A7F72' : '#6B6B66',
//               cursor: 'pointer',
//               borderRadius: '4px',
//               margin: '4px 24px',
//               fontSize: '14px',
//               fontWeight: item.href === location.pathname ? '500' : '400',
//               display: 'flex',
//               alignItems: 'center',
//               gap: '12px',
//               transition: 'background 0.2s',
//             }}
//             onMouseOver={(e) => e.currentTarget.style.background = '#F2F2EF'}
//             onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
//             onClick={() => window.location.href = item.href}
//           >
//             <item.icon size={18} strokeWidth={1.5} /> {item.title}
//           </div>
//         ))}
//       </nav>

//       {/* Bottom actions */}
//       <div className='sidebar-bottom' style={{
//         padding: '24px',
//         borderTop: '1px solid #E5E5E2',
//         marginTop: 'auto',
//       }}>
//         <button
//           type='button'
//           onClick={() => {
//             setIsOpen(false)
//             setTimeout(() => setIsOpen(true), 100)
//           }}
//           style={{
//             width: '100%', padding: '12px', background: '#FFFFFF', border: '1px solid #E5E5E2',
//             borderRadius: '4px', cursor: 'pointer', textAlign: 'left', fontSize: '14px',
//             color: '#6B6B66', marginBottom: '8px',
//           }}
//         >
//           Settings
//         </button>
//         <button
//           type='button'
//           onClick={handleLogout}
//           style={{
//             width: '100%', padding: '12px', background: '#FEF2F2', border: '1px solid #FECACA',
//             borderRadius: '4px', cursor: 'pointer', textAlign: 'left', fontSize: '14px',
//             color: '#A94438', fontWeight: '500',
//           }}
//         >
//           Log out
//         </button>
//       </div>
//     </aside>
//   )
// }

// export default Sidebar
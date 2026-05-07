import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { LogOut, LayoutDashboard, Dumbbell, User } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [signingOut, setSigningOut] = useState(false)

  const handleSignOut = async () => {
    setSigningOut(true)
    await signOut()
    navigate('/login')
  }

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 text-xs uppercase tracking-widest px-3 py-2 transition-colors duration-150 ${
      isActive
        ? 'text-acid border-b-2 border-acid'
        : 'text-iron-300 hover:text-white border-b-2 border-transparent'
    }`

  return (
    <nav className="bg-iron-900 border-b border-iron-700 sticky top-0 z-40">
      <div className="container mx-auto px-4 max-w-5xl flex items-center justify-between h-14">
        {/* Logo */}
        <Link to="/dashboard" className="font-display text-2xl text-acid tracking-widest">
          FITLOG
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          <NavLink to="/dashboard" className={navLinkClass}>
            <LayoutDashboard size={14} />
            <span className="hidden sm:inline">Dashboard</span>
          </NavLink>
          <NavLink to="/workouts" className={navLinkClass}>
            <Dumbbell size={14} />
            <span className="hidden sm:inline">Workouts</span>
          </NavLink>
          <NavLink to="/profile" className={navLinkClass}>
            <User size={14} />
            <span className="hidden sm:inline">Perfil</span>
          </NavLink>
        </div>

        {/* User + logout */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-iron-400 hidden md:block truncate max-w-[140px]">
            {user?.user_metadata?.full_name || user?.email}
          </span>
          <button
            onClick={handleSignOut}
            disabled={signingOut}
            className="flex items-center gap-1.5 text-xs text-iron-300 hover:text-danger transition-colors duration-150 uppercase tracking-widest"
          >
            <LogOut size={14} />
            <span className="hidden sm:inline">Salir</span>
          </button>
        </div>
      </div>
    </nav>
  )
}

import { NavLink } from "react-router-dom"

const linkBase =
  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all"

// const linkInactive =
//   "text-gray-300 hover:bg-white/5 hover:text-white"

const linkActive =
  "bg-gradient-to-r from-green-400 to-emerald-500 text-black font-semibold shadow-lg"

export default function Sidebar() {
  return (
    <aside className="w-72 bg-gradient-to-b from-gray-900 to-gray-950 border-r border-white/5 p-6">
      {/* Logo */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-green-400 tracking-wide">
          GameCafe
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Gaming Café Management
        </p>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        <NavLink exact to="/" className={linkBase} activeClassName={linkActive}>
          📊 <span>Dashboard</span>
        </NavLink>

        <NavLink to="/computers" className={linkBase} activeClassName={linkActive}>
          🖥️ <span>Computers</span>
        </NavLink>

        <NavLink to="/sessions" className={linkBase} activeClassName={linkActive}>
          ⏱️ <span>Sessions</span>
        </NavLink>

        <NavLink to="/settings" className={linkBase} activeClassName={linkActive}>
          ⚙️ <span>Settings</span>
        </NavLink>
      </nav>
    </aside>
  )
}

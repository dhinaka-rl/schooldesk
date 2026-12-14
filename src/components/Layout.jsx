import { NavLink, Outlet, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/users', label: 'Users' },
]

export default function Layout() {
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen md:flex">
      <aside className="bg-navy text-white md:min-h-screen md:w-60 md:shrink-0">
        <div className="border-b border-white/10 px-6 py-6">
          <p className="font-serif text-xl tracking-wide">SchoolDesk</p>
          <p className="mt-1 text-xs text-gold-soft/70">School administration</p>
        </div>
        <nav className="flex md:flex-col md:py-4">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `border-l-2 px-6 py-3 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'border-gold bg-white/10 text-white'
                    : 'border-transparent text-white/70 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-5 sm:p-10">
        
        <div key={pathname} className="animate-fade mx-auto max-w-5xl">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

import { Link, NavLink } from 'react-router-dom';
import {
  Building2,
  Home,
  Users,
  DollarSign,
  Wrench,
  Search,
  Bell,
} from 'lucide-react';

export const NAV_ITEMS = [
  { name: 'Dashboard', icon: Home, to: '/dashboard' },
  { name: 'Properties', icon: Building2, to: '/properties' },
  { name: 'Tenants', icon: Users, to: '/tenants' },
  { name: 'Payments', icon: DollarSign, to: '/payments' },
  { name: 'Maintenance', icon: Wrench, to: '/maintenance' },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 px-4 sm:px-6 py-4 bg-white border-b border-slate-100">
      {/* Left: Logo + Nav */}
      <div className="flex items-center gap-6 lg:gap-8 min-w-0">
        <Link to="/dashboard" className="flex items-center gap-2.5 shrink-0">
          <span className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/30">
            <Building2 size={20} />
          </span>
          <span className="font-bold text-xl tracking-tight text-slate-900">
            Zenrent
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1.5">
          {NAV_ITEMS.map(({ name, icon: Icon, to }) => (
            <NavLink
              key={name}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              <Icon size={16} />
              {name}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Right: Search + Bell + Profile */}
      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        <div className="relative hidden md:block w-48 lg:w-64">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-200 transition"
          />
        </div>

        <button
          aria-label="Notifications"
          className="relative w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition"
        >
          <Bell size={18} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
        </button>

        <div className="hidden sm:block w-px h-8 bg-slate-100" />

        <button className="flex items-center gap-3 hover:opacity-80 transition">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-semibold text-slate-900 leading-tight">
              Mr. David
            </div>
            <div className="text-xs text-slate-400">Admin</div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
            alt="Mr. David"
            className="w-10 h-10 rounded-full object-cover border-2 border-slate-100"
          />
        </button>
      </div>
    </header>
  );
}
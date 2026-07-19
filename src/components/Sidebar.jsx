import { NavLink } from "react-router-dom";
import { LayoutDashboard, PlusSquare, Eye, X } from "lucide-react";

const navItems = [
  { to: "/posts",        label: "All Posts", icon: LayoutDashboard, end: true },
  { to: "/posts/create", label: "Add New",   icon: PlusSquare,      end: true },
  { to: "/preview",      label: "Preview",   icon: Eye,             end: true },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <aside
      className={`
        h-screen shrink-0 z-30 flex flex-col
        bg-gradient-to-b from-slate-900 to-slate-800
        shadow-2xl transition-all duration-300 ease-in-out
        ${isOpen ? "w-64" : "w-0"}
        overflow-hidden
        fixed lg:relative lg:z-auto
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
    >
      {/* Inner content – always 256px wide, hidden by overflow when w-0 */}
      <div className="flex flex-col h-full w-64">
        {/* Logo + close button */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-700/80 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shrink-0">
              <span className="text-white font-bold text-sm">SV</span>
            </div>
            <span className="text-white font-semibold text-base tracking-tight whitespace-nowrap">
              Sharing<span className="text-violet-400">Vision</span>
            </span>
          </div>
          {/* Close button visible only on mobile */}
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
            aria-label="Close sidebar"
          >
            <X size={17} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest px-3 mb-3">
            Navigation
          </p>
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => {
                if (window.innerWidth < 1024) onClose();
              }}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                ${
                  isActive
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-500/30"
                    : "text-slate-400 hover:text-white hover:bg-slate-700/60"
                }`
              }
            >
              <Icon size={17} className="shrink-0" />
              <span className="whitespace-nowrap">{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-slate-700/80 shrink-0">
          <p className="text-slate-500 text-[11px] text-center">
            © 2023 Technical Test
          </p>
        </div>
      </div>
    </aside>
  );
}

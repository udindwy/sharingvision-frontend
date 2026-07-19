import { Menu, X, Bell, User, ChevronDown } from "lucide-react";
import { useLocation } from "react-router-dom";

const pageTitles = {
  "/posts":        "All Posts",
  "/posts/create": "Add New Article",
  "/preview":      "Preview",
};

function getTitle(pathname) {
  if (pathname.startsWith("/posts/edit/")) return "Edit Article";
  return pageTitles[pathname] || "Dashboard";
}

export default function Navbar({ isOpen, onToggleSidebar }) {
  const { pathname } = useLocation();
  const title = getTitle(pathname);

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-5 sticky top-0 z-10 shadow-sm shrink-0">
      {/* Left — Hamburger + Page Title */}
      <div className="flex items-center gap-3">
        {/* Hamburger: visible di semua ukuran layar */}
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 active:scale-95 transition-all"
          aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
          title={isOpen ? "Close sidebar" : "Open sidebar"}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Divider */}
        <span className="w-px h-6 bg-slate-200" />

        {/* Page title */}
        <div>
          <h1 className="text-slate-800 font-semibold text-base leading-tight">
            {title}
          </h1>
          <p className="text-slate-400 text-[11px] hidden sm:block leading-tight">
            Sharing Vision — Article Management
          </p>
        </div>
      </div>

      {/* Right — Notification + User Profile */}
      <div className="flex items-center gap-1.5">
        {/* Notification bell */}
        <button
          className="relative p-2 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 active:scale-95 transition-all"
          title="Notifications"
        >
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-violet-500 rounded-full ring-2 ring-white" />
        </button>

        {/* Divider */}
        <span className="w-px h-6 bg-slate-200 mx-1" />

        {/* User Profile */}
        <button className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-slate-100 active:scale-95 transition-all group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-md shrink-0">
            <User size={14} className="text-white" />
          </div>
          <div className="hidden sm:flex flex-col items-start leading-tight">
            <span className="text-slate-800 text-sm font-semibold">Admin</span>
            <span className="text-slate-400 text-[10px]">Administrator</span>
          </div>
          <ChevronDown
            size={14}
            className="text-slate-400 hidden sm:block group-hover:text-slate-600 transition-colors"
          />
        </button>
      </div>
    </header>
  );
}

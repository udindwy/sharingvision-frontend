import { useNavigate } from "react-router-dom";
import { Home, AlertCircle } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mx-auto mb-6">
          <AlertCircle className="text-violet-400" size={36} />
        </div>
        <h1 className="text-7xl font-extrabold text-white mb-2">404</h1>
        <h2 className="text-2xl font-bold text-slate-200 mb-3">
          Page Not Found
        </h2>
        <p className="text-slate-400 mb-8 leading-relaxed">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <button
          onClick={() => navigate("/posts")}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl
            bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold
            hover:from-violet-700 hover:to-indigo-700 active:scale-95
            shadow-lg shadow-violet-500/30 transition-all duration-200"
        >
          <Home size={16} />
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

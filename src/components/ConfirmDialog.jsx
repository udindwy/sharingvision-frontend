import { AlertTriangle, X } from "lucide-react";

export default function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel, isLoading }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* Dialog */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-in fade-in zoom-in-95 duration-200">
        {/* Close button */}
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
        >
          <X size={16} />
        </button>

        {/* Icon */}
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-50 mb-4">
          <AlertTriangle className="text-red-500" size={22} />
        </div>

        {/* Content */}
        <h3 className="text-slate-900 font-bold text-lg mb-2">
          {title || "Are you sure?"}
        </h3>
        <p className="text-slate-500 text-sm mb-6">
          {message || "This action cannot be undone."}
        </p>

        {/* Buttons */}
        <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4 mt-6">
          <button
            onClick={onCancel}
            disabled={isLoading}
            className="w-full sm:w-auto sm:flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="w-full sm:w-auto sm:flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-red-500 hover:bg-red-600 active:scale-95 transition-all disabled:opacity-60 shadow-lg shadow-red-500/25"
          >
            {isLoading ? "Moving..." : "Move to Trash"}
          </button>
        </div>
      </div>
    </div>
  );
}

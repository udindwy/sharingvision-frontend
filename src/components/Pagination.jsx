import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-1.5 mt-8">
      {/* Prev */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium
          text-slate-600 bg-white border border-slate-200 shadow-sm
          hover:bg-slate-50 hover:border-slate-300 active:scale-95
          disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100
          transition-all duration-200"
      >
        <ChevronLeft size={15} />
        Prev
      </button>

      {/* Page Numbers */}
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-9 h-9 rounded-lg text-sm font-medium transition-all duration-200 active:scale-95
            ${
              page === currentPage
                ? "bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30"
                : "bg-white text-slate-600 border border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300"
            }`}
        >
          {page}
        </button>
      ))}

      {/* Next */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium
          text-slate-600 bg-white border border-slate-200 shadow-sm
          hover:bg-slate-50 hover:border-slate-300 active:scale-95
          disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100
          transition-all duration-200"
      >
        Next
        <ChevronRight size={15} />
      </button>
    </div>
  );
}

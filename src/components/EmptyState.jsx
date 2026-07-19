import { FileSearch } from "lucide-react";

export default function EmptyState({ message = "No articles found.", description }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center">
        <FileSearch className="text-slate-400" size={28} />
      </div>
      <div>
        <p className="text-slate-700 font-semibold text-base">{message}</p>
        {description && (
          <p className="text-slate-400 text-sm mt-1">{description}</p>
        )}
      </div>
    </div>
  );
}

import { Loader2 } from "lucide-react";

export default function Loading({ message = "Loading data..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-slate-500">
      <Loader2 className="animate-spin text-violet-500" size={36} />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}

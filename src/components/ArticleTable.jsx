import { Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ArticleTable({ articles, onTrash }) {
  const navigate = useNavigate();

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm bg-white">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="px-5 py-3.5 font-semibold text-slate-600 w-1/2">
              Title
            </th>
            <th className="px-5 py-3.5 font-semibold text-slate-600">
              Category
            </th>
            <th className="px-5 py-3.5 font-semibold text-slate-600 text-center">
              Action
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {articles.map((article) => (
            <tr
              key={article.id}
              className="hover:bg-slate-50/70 transition-colors group"
            >
              <td className="px-5 py-4">
                <span className="font-medium text-slate-800 line-clamp-1">
                  {article.title}
                </span>
              </td>
              <td className="px-5 py-4">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-violet-50 text-violet-700 border border-violet-100">
                  {article.category}
                </span>
              </td>
              <td className="px-5 py-4">
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => navigate(`/posts/edit/${article.id}`)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 transition-all duration-200"
                    title="Edit article"
                  >
                    <Pencil size={13} />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => onTrash(article)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 bg-slate-100 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
                    title="Move to trash"
                  >
                    <Trash2 size={13} />
                    <span>Trash</span>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import Loading from "../components/Loading";
import EmptyState from "../components/EmptyState";
import ConfirmDialog from "../components/ConfirmDialog";
import { getArticles, updateArticle } from "../api/articleApi";
import {
  Pencil,
  Trash2,
  Plus,
  RefreshCw,
  CheckCircle2,
  FileText,
  Archive,
} from "lucide-react";

/* ── Tab definitions ──────────────────────────────────────── */
const TABS = [
  {
    key: "publish",
    label: "Published",
    icon: CheckCircle2,
    color: "text-emerald-600",
    activeBg: "bg-emerald-600",
    badgeBg: "bg-emerald-100 text-emerald-700",
  },
  {
    key: "draft",
    label: "Drafts",
    icon: FileText,
    color: "text-amber-600",
    activeBg: "bg-amber-500",
    badgeBg: "bg-amber-100 text-amber-700",
  },
  {
    key: "thrash",
    label: "Trashed",
    icon: Archive,
    color: "text-red-500",
    activeBg: "bg-red-500",
    badgeBg: "bg-red-100 text-red-600",
  },
];

/* ── Inline article table (fully responsive) ──────────────── */
function ArticleRow({ article, onEdit, onTrash }) {
  return (
    <tr className="hover:bg-slate-50/80 transition-colors group">
      {/* Title */}
      <td className="px-5 py-4">
        <div className="font-medium text-slate-800 text-sm leading-snug line-clamp-2 group-hover:text-violet-700 transition-colors">
          {article.title}
        </div>
        {/* Category shown on mobile below title */}
        <span className="mt-1.5 inline-flex sm:hidden items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-violet-50 text-violet-700 border border-violet-100">
          {article.category}
        </span>
      </td>

      {/* Category — hidden on mobile, shown on sm+ */}
      <td className="hidden sm:table-cell px-5 py-4">
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-violet-50 text-violet-700 border border-violet-100">
          {article.category}
        </span>
      </td>

      {/* Actions */}
      <td className="px-4 py-4">
        <div className="flex items-center justify-end gap-1.5">
          <button
            onClick={() => onEdit(article.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold
              text-slate-600 bg-white border border-slate-200
              hover:border-violet-300 hover:text-violet-700 hover:bg-violet-50
              active:scale-95 transition-all duration-150 shadow-sm"
            title="Edit article"
          >
            <Pencil size={12} />
            <span className="hidden sm:inline">Edit</span>
          </button>
          <button
            onClick={() => onTrash(article)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold
              text-slate-600 bg-white border border-slate-200
              hover:border-red-300 hover:text-red-600 hover:bg-red-50
              active:scale-95 transition-all duration-150 shadow-sm"
            title="Move to trash"
          >
            <Trash2 size={12} />
            <span className="hidden sm:inline">Trash</span>
          </button>
        </div>
      </td>
    </tr>
  );
}

function ArticleTable({ articles, onEdit, onTrash }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="bg-slate-50/80 border-b border-slate-200">
            <th className="px-5 py-3.5 font-semibold text-slate-500 text-xs uppercase tracking-wide">
              Title
            </th>
            <th className="hidden sm:table-cell px-5 py-3.5 font-semibold text-slate-500 text-xs uppercase tracking-wide">
              Category
            </th>
            <th className="px-4 py-3.5 font-semibold text-slate-500 text-xs uppercase tracking-wide text-right">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {articles.map((article) => (
            <ArticleRow
              key={article.id}
              article={article}
              onEdit={onEdit}
              onTrash={onTrash}
            />
          ))}
        </tbody>
      </table>

      {/* Footer row */}
      <div className="px-5 py-3 bg-slate-50/60 border-t border-slate-100 flex items-center justify-between">
        <p className="text-slate-400 text-xs">
          Showing <span className="font-semibold text-slate-600">{articles.length}</span> article{articles.length !== 1 ? "s" : ""}
        </p>
      </div>
    </div>
  );
}

/* ── Main page component ──────────────────────────────────── */
export default function AllPosts() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("publish");
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [counts, setCounts] = useState({ publish: 0, draft: 0, thrash: 0 });

  const [trashTarget, setTrashTarget] = useState(null);
  const [isTrashLoading, setIsTrashLoading] = useState(false);

  /* Fetch articles + update count for active tab */
  const fetchArticles = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await getArticles(activeTab, 100, 0);
      const data = res.data;
      setArticles(data);
      setCounts((prev) => ({ ...prev, [activeTab]: data.length }));
    } catch (err) {
      setError("Failed to load articles. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  const handleTrashConfirm = async () => {
    if (!trashTarget) return;
    setIsTrashLoading(true);
    try {
      await updateArticle(trashTarget.id, {
        title: trashTarget.title,
        content: trashTarget.content,
        category: trashTarget.category,
        status: "thrash",
      });
      setTrashTarget(null);
      fetchArticles();
    } catch (err) {
      alert("Failed to move article to trash. Please try again.");
      console.error(err);
    } finally {
      setIsTrashLoading(false);
    }
  };

  const activeTabConfig = TABS.find((t) => t.key === activeTab);

  return (
    <Layout>
      <div className="w-full space-y-6">

        {/* ── Page Header ─────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
              All Posts
            </h2>
            <p className="text-slate-500 text-sm mt-0.5">
              Manage your articles across all statuses.
            </p>
          </div>
        </div>

        {/* ── Tabs ─────────────────────────────────────────── */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {TABS.map(({ key, label, icon: Icon, activeBg, badgeBg }) => {
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold
                  whitespace-nowrap transition-all duration-200 border
                  ${
                    isActive
                      ? "bg-white text-slate-800 border-slate-200 shadow-sm"
                      : "text-slate-500 border-transparent hover:text-slate-700 hover:bg-white/60"
                  }`}
              >
                <Icon
                  size={15}
                  className={isActive ? "text-violet-600" : "text-slate-400"}
                />
                {label}
                {counts[key] > 0 && (
                  <span
                    className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold
                      ${isActive ? badgeBg : "bg-slate-100 text-slate-500"}`}
                  >
                    {counts[key]}
                  </span>
                )}
              </button>
            );
          })}

          {/* Refresh button */}
          <button
            onClick={fetchArticles}
            disabled={isLoading}
            className="ml-auto flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium
              text-slate-500 border border-transparent hover:border-slate-200 hover:bg-white hover:text-slate-700
              disabled:opacity-40 transition-all duration-200"
            title="Refresh"
          >
            <RefreshCw size={14} className={isLoading ? "animate-spin" : ""} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>

        {/* ── Content card ─────────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Card header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              {activeTabConfig && (
                <activeTabConfig.icon
                  size={16}
                  className={activeTabConfig.color}
                />
              )}
              <span className="font-semibold text-slate-700 text-sm">
                {activeTabConfig?.label} Articles
              </span>
            </div>
            {!isLoading && articles.length > 0 && (
              <span className="text-xs text-slate-400">
                {articles.length} result{articles.length !== 1 ? "s" : ""}
              </span>
            )}
          </div>

          {/* Content area */}
          <div className="min-h-[240px]">
            {isLoading ? (
              <Loading message={`Loading ${activeTabConfig?.label?.toLowerCase()} articles...`} />
            ) : error ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3 px-6 text-center">
                <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
                  <RefreshCw size={20} className="text-red-400" />
                </div>
                <p className="text-slate-700 font-semibold text-sm">{error}</p>
                <button
                  onClick={fetchArticles}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 transition-colors"
                >
                  Try again
                </button>
              </div>
            ) : articles.length === 0 ? (
              <EmptyState
                message={`No ${activeTabConfig?.label?.toLowerCase()} articles yet.`}
                description={
                  activeTab === "publish"
                    ? "Publish your first article to see it here."
                    : activeTab === "draft"
                    ? "Save articles as draft to see them here."
                    : "Articles moved to trash will appear here."
                }
              />
            ) : (
              <ArticleTable
                articles={articles}
                onEdit={(id) => navigate(`/posts/edit/${id}`)}
                onTrash={(article) => setTrashTarget(article)}
              />
            )}
          </div>
        </div>
      </div>

      {/* ── Confirm Dialog ───────────────────────────────────── */}
      <ConfirmDialog
        isOpen={!!trashTarget}
        title="Move to Trash?"
        message={`"${trashTarget?.title}" will be moved to trash. You can restore it later.`}
        onConfirm={handleTrashConfirm}
        onCancel={() => setTrashTarget(null)}
        isLoading={isTrashLoading}
      />
    </Layout>
  );
}

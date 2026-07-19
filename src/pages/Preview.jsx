import { useState, useEffect, useCallback } from "react";
import Layout from "../components/Layout";
import Loading from "../components/Loading";
import EmptyState from "../components/EmptyState";
import Pagination from "../components/Pagination";
import { getArticles } from "../api/articleApi";
import { Tag, Calendar, BookOpen } from "lucide-react";

const LIMIT = 5;

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function ArticleCard({ article }) {
  const [expanded, setExpanded] = useState(false);
  const preview = article.content.slice(0, 300);
  const hasMore = article.content.length > 300;

  return (
    <article className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 lg:p-8 hover:shadow-md transition-all duration-300 group">
      {/* Category & Date */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-50 text-violet-700 border border-violet-100">
          <Tag size={11} />
          {article.category}
        </span>
        {article.created_date && (
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Calendar size={11} />
            {formatDate(article.created_date)}
          </span>
        )}
      </div>

      {/* Title */}
      <h2 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-violet-700 transition-colors leading-tight">
        {article.title}
      </h2>

      {/* Content */}
      <div className="text-slate-600 text-sm leading-relaxed">
        <p className="whitespace-pre-line">
          {expanded ? article.content : preview}
          {!expanded && hasMore && "..."}
        </p>
        {hasMore && (
          <button
            onClick={() => setExpanded((v) => !v)}
            className="mt-3 flex items-center gap-1.5 text-violet-600 font-medium text-xs hover:text-violet-800 transition-colors"
          >
            <BookOpen size={13} />
            {expanded ? "Show less" : "Read more"}
          </button>
        )}
      </div>
    </article>
  );
}

export default function Preview() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);

  const fetchArticles = useCallback(async (page) => {
    setIsLoading(true);
    setError(null);
    const offset = (page - 1) * LIMIT;
    try {
      // Fetch LIMIT+1 to detect if next page exists
      const res = await getArticles("publish", LIMIT + 1, offset);
      const data = res.data;
      if (data.length > LIMIT) {
        setArticles(data.slice(0, LIMIT));
        setHasNextPage(true);
      } else {
        setArticles(data);
        setHasNextPage(false);
      }
    } catch (err) {
      setError("Failed to load articles. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchArticles(currentPage);
  }, [currentPage, fetchArticles]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Compute total pages: we know current page exists, and whether next page exists
  const totalPages = hasNextPage ? currentPage + 1 : currentPage;

  return (
    <Layout>
      <div className="w-full max-w-3xl">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-50 text-violet-700 text-sm font-medium border border-violet-100 mb-4">
            <BookOpen size={14} />
            Blog Preview
          </div>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-2">
            Published Articles
          </h1>
          <p className="text-slate-500 text-base">
            Explore all published articles from the team.
          </p>
        </div>

        {/* Content */}
        {isLoading ? (
          <Loading message="Loading articles..." />
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
            <p className="text-red-600 font-medium">{error}</p>
            <button
              onClick={() => fetchArticles(currentPage)}
              className="mt-3 text-sm text-red-500 underline hover:text-red-700"
            >
              Retry
            </button>
          </div>
        ) : articles.length === 0 && currentPage === 1 ? (
          <EmptyState
            message="No published articles yet."
            description="Published articles will appear here."
          />
        ) : (
          <div className="space-y-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {!isLoading && !error && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </Layout>
  );
}

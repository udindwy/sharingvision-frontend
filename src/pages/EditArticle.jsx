import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import ArticleForm from "../components/ArticleForm";
import Loading from "../components/Loading";
import { getArticle, updateArticle } from "../api/articleApi";

export default function EditArticle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [isFetching, setIsFetching] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState(null);

  useEffect(() => {
    const load = async () => {
      setIsFetching(true);
      setFetchError(null);
      try {
        const res = await getArticle(id);
        setArticle(res.data.data);
      } catch (err) {
        setFetchError(
          err?.response?.status === 404
            ? "Article not found."
            : "Failed to load article. Please try again."
        );
        console.error(err);
      } finally {
        setIsFetching(false);
      }
    };
    load();
  }, [id]);

  const handleSubmit = async (data) => {
    setIsLoading(true);
    try {
      await updateArticle(id, data);
      navigate("/posts");
    } catch (err) {
      const detail = err?.response?.data?.detail;
      if (Array.isArray(detail)) {
        const msgs = detail.map((d) => d.msg).join("\n");
        alert(`Validation error:\n${msgs}`);
      } else {
        alert(detail || "Failed to update article. Please try again.");
      }
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <div className="w-full max-w-2xl">
        {/* Page Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Edit Article</h2>
          <p className="text-slate-500 text-sm mt-1">
            Update the article details below.
          </p>
        </div>

        {isFetching ? (
          <Loading message="Loading article..." />
        ) : fetchError ? (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
            <p className="text-red-600 font-medium">{fetchError}</p>
            <button
              onClick={() => navigate("/posts")}
              className="mt-4 text-sm text-violet-600 underline hover:text-violet-800"
            >
              Back to All Posts
            </button>
          </div>
        ) : (
          <ArticleForm
            initialData={article}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
        )}
      </div>
    </Layout>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import ArticleForm from "../components/ArticleForm";
import { createArticle } from "../api/articleApi";

export default function AddNew() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data) => {
    setIsLoading(true);
    try {
      await createArticle(data);
      navigate("/posts");
    } catch (err) {
      const detail = err?.response?.data?.detail;
      if (Array.isArray(detail)) {
        const msgs = detail.map((d) => d.msg).join("\n");
        alert(`Validation error:\n${msgs}`);
      } else {
        alert(detail || "Failed to create article. Please try again.");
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
          <h2 className="text-2xl font-bold text-slate-800">Add New Article</h2>
          <p className="text-slate-500 text-sm mt-1">
            Fill in the form below to create a new article.
          </p>
        </div>

        <ArticleForm onSubmit={handleSubmit} isLoading={isLoading} />
      </div>
    </Layout>
  );
}

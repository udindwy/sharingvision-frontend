import { useState, useEffect } from "react";
import { Save, FileText } from "lucide-react";

const RULES = {
  title: { required: true, minLength: 20, label: "Title" },
  content: { required: true, minLength: 200, label: "Content" },
  category: { required: true, minLength: 3, label: "Category" },
};

function validate(form) {
  const errors = {};
  for (const [field, rule] of Object.entries(RULES)) {
    const value = (form[field] || "").trim();
    if (rule.required && !value) {
      errors[field] = `${rule.label} is required.`;
    } else if (value.length < rule.minLength) {
      errors[field] = `${rule.label} must be at least ${rule.minLength} characters (currently ${value.length}).`;
    }
  }
  return errors;
}

export default function ArticleForm({ initialData = {}, onSubmit, isLoading }) {
  const [form, setForm] = useState({
    title: "",
    content: "",
    category: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setForm({
        title: initialData.title || "",
        content: initialData.content || "",
        category: initialData.category || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (status) => {
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    onSubmit({ ...form, status });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 lg:p-8">
      <div className="space-y-6">
        {/* Title */}
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter article title (min. 20 characters)"
            className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400
              bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 transition-all
              ${
                errors.title
                  ? "border-red-400 focus:ring-red-200"
                  : "border-slate-200 focus:ring-violet-200 focus:border-violet-400"
              }`}
          />
          {errors.title && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
              <span>⚠</span> {errors.title}
            </p>
          )}
          <p className="mt-1 text-xs text-slate-400">
            {form.title.trim().length}/20 min characters
          </p>
        </div>

        {/* Content */}
        <div>
          <label
            htmlFor="content"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            Content <span className="text-red-500">*</span>
          </label>
          <textarea
            id="content"
            name="content"
            value={form.content}
            onChange={handleChange}
            rows={10}
            placeholder="Write your article content here (min. 200 characters)"
            className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400
              bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 transition-all resize-y
              ${
                errors.content
                  ? "border-red-400 focus:ring-red-200"
                  : "border-slate-200 focus:ring-violet-200 focus:border-violet-400"
              }`}
          />
          {errors.content && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
              <span>⚠</span> {errors.content}
            </p>
          )}
          <p className="mt-1 text-xs text-slate-400">
            {form.content.trim().length}/200 min characters
          </p>
        </div>

        {/* Category */}
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            Category <span className="text-red-500">*</span>
          </label>
          <input
            id="category"
            name="category"
            type="text"
            value={form.category}
            onChange={handleChange}
            placeholder="Enter category (min. 3 characters)"
            className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 placeholder-slate-400
              bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 transition-all
              ${
                errors.category
                  ? "border-red-400 focus:ring-red-200"
                  : "border-slate-200 focus:ring-violet-200 focus:border-violet-400"
              }`}
          />
          {errors.category && (
            <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
              <span>⚠</span> {errors.category}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => handleSubmit("publish")}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl
              bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold
              hover:from-violet-700 hover:to-indigo-700 active:scale-95
              disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100
              shadow-lg shadow-violet-500/25 transition-all duration-200"
          >
            <Save size={15} />
            {isLoading ? "Saving..." : "Publish"}
          </button>
          <button
            type="button"
            onClick={() => handleSubmit("draft")}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl
              bg-slate-100 text-slate-700 text-sm font-semibold
              hover:bg-slate-200 active:scale-95
              disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100
              transition-all duration-200"
          >
            <FileText size={15} />
            {isLoading ? "Saving..." : "Save as Draft"}
          </button>
        </div>
      </div>
    </div>
  );
}

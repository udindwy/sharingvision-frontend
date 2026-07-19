import { Routes, Route, Navigate } from "react-router-dom";
import AllPosts from "../pages/AllPosts";
import AddNew from "../pages/AddNew";
import EditArticle from "../pages/EditArticle";
import Preview from "../pages/Preview";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Redirect root to /posts */}
      <Route path="/" element={<Navigate to="/posts" replace />} />

      {/* Dashboard routes */}
      <Route path="/posts" element={<AllPosts />} />
      <Route path="/posts/create" element={<AddNew />} />
      <Route path="/posts/edit/:id" element={<EditArticle />} />

      {/* Blog preview */}
      <Route path="/preview" element={<Preview />} />

      {/* Catch-all 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

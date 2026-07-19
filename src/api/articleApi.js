import api from "./axios";

/**
 * Fetch articles with optional status filter and pagination.
 * @param {string|null} status - 'publish' | 'draft' | 'thrash' | null
 * @param {number} limit
 * @param {number} offset
 */
export const getArticles = (status = null, limit = 10, offset = 0) => {
  return api.get("/article", {
    params: { status, limit, offset },
  });
};

/**
 * Fetch a single article by ID.
 * @param {number} id
 */
export const getArticle = (id) => {
  return api.get(`/article/${id}`);
};

/**
 * Create a new article.
 * @param {{ title: string, content: string, category: string, status: string }} data
 */
export const createArticle = (data) => {
  return api.post("/article", data);
};

/**
 * Update an existing article.
 * @param {number} id
 * @param {{ title: string, content: string, category: string, status: string }} data
 */
export const updateArticle = (id, data) => {
  return api.put(`/article/${id}`, data);
};

/**
 * Hard-delete an article by ID.
 * @param {number} id
 */
export const deleteArticle = (id) => {
  return api.delete(`/article/${id}`);
};

const axios = require("axios");

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: process.env.API_BASE_URL || "https://verbumdei.io.vn",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Get latest articles from the API
 * @param {number} limit - Number of articles to fetch
 * @returns {Promise<Array>} Array of articles or empty array on error
 */
async function getLatestArticles(limit = 6) {
  try {
    const response = await apiClient.get("/articles", {
      params: {
        page: 1,
        limit: limit,
      },
    });

    // API returns data in response.data.data format
    return response.data.data || [];
  } catch (error) {
    console.error("Error fetching latest articles:", error.message);
    return [];
  }
}

/**
 * Get a single article by ID
 * @param {string} id - Article ID
 * @returns {Promise<Object|null>} Article object or null on error
 */
async function getArticleById(id) {
  try {
    const response = await apiClient.get(`/articles/${id}`);

    // API returns single article in response.data format
    return response.data || null;
  } catch (error) {
    console.error(`Error fetching article ${id}:`, error.message);
    return null;
  }
}

/**
 * Get related articles for a specific article
 * @param {string} id - Article ID
 * @returns {Promise<Array>} Array of related articles or empty array on error
 */
async function getRelatedArticles(id) {
  try {
    const response = await apiClient.get(`/articles/${id}/related`);

    // API returns data in response.data.data format
    return response.data.data || [];
  } catch (error) {
    console.error(`Error fetching related articles for ${id}:`, error.message);
    return [];
  }
}

module.exports = {
  getLatestArticles,
  getArticleById,
  getRelatedArticles,
};

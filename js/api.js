/**
 * api.js - Mock API service
 * Simulates network fetch with 1000-1500ms delay
 */

const API = (() => {
  function _delay(ms) {
    const time = ms || Math.floor(Math.random() * 500) + 1000; // 1000-1500ms
    return new Promise(resolve => setTimeout(resolve, time));
  }

  async function _fetchContent() {
    await _delay();
    const response = await fetch('data/content.json');
    if (!response.ok) {
      throw new Error(`Failed to fetch content (${response.status})`);
    }
    return response.json();
  }

  // Cache to avoid multiple fetches
  let _cache = null;

  async function _getAll() {
    if (_cache) return _cache;
    _cache = await _fetchContent();
    return _cache;
  }

  return {
    async getHeroContent() {
      const data = await _getAll();
      return data.hero;
    },

    async getFeaturesContent() {
      const data = await _getAll();
      return data.featuresSection;
    },

    async getNavigation() {
      const data = await _getAll();
      return data.navigation;
    },

    async getContent() {
      return _getAll();
    }
  };
})();

export default API;
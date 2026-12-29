const API_BASE = import.meta.env.VITE_API_URL || 'https://sysodeama-backend.onrender.com';

async function requestJson(path) {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok) {
    const error = new Error(`Request failed with status ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

export async function fetchProjects() {
  const data = await requestJson('/projects');
  return data.projects || [];
}

export async function fetchProjectBySlug(slug) {
  return requestJson(`/projects/${encodeURIComponent(slug)}`);
}

export async function fetchFeaturedBuilds() {
  const data = await requestJson('/featured-builds');
  return data.featuredBuilds || [];
}

export async function fetchProducts() {
  const data = await requestJson('/products');
  return data.products || [];
}

export async function fetchProductBySlug(slug) {
  return requestJson(`/products/${encodeURIComponent(slug)}`);
}

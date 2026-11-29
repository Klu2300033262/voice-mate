/**
 * Thin API client. All requests use relative URLs so the same build works
 * in Docker (nginx proxies /api to the backend) and in local dev (Vite proxy).
 */

const API_BASE = '/api';

export async function fetchHealth({ signal } = {}) {
  const response = await fetch(`${API_BASE}/health`, { signal });
  if (!response.ok) {
    throw new Error(`Health check failed with status ${response.status}`);
  }
  return response.json();
}

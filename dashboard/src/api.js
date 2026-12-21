const base = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function api(path, options = {}) {
  const response = await fetch(base + path, {
    ...options, credentials: 'include', cache: 'no-store',
    headers: { ...options.headers, 'X-Portfolio-Admin': '1' },
  });
  if (!response.ok) {
    if (response.status === 401) window.dispatchEvent(new Event('session-ended'));
    throw new Error(response.status === 401 ? 'Sign in with a valid admin key.' :
      'Request failed. Check your connection and server configuration.');
  }
  return response;
}

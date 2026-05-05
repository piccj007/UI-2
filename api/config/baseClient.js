// Base HTTP client: sets baseURL, default headers, auth token injection, and error interceptors

const BASE_URL = 'http://localhost:3000/api';

function getAuthToken() {
  return localStorage.getItem('accessToken');
}

async function baseClient(url, options = {}) {
  const token = getAuthToken();
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };
  if (token) {
    defaultHeaders.Authorization = `Bearer ${token}`;
  }
  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers: { ...defaultHeaders, ...options.headers },
  });
  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

export default baseClient;
import axios from 'axios';

const instance = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:8085',
});

// Attach Bearer Token if present and not expired, except for auth endpoints
instance.interceptors.request.use((config) => {
  const url = typeof config.url === 'string' ? config.url : '';
  // Do not attach Authorization for auth routes
  if (url.startsWith('/auth/')) {
    return config;
  }

  const token = localStorage.getItem('token');
  const tokenExpiry = localStorage.getItem('tokenExpiry');

  if (token && (!tokenExpiry || new Date().getTime() < Number(tokenExpiry))) {
    config.headers.Authorization = `Bearer ${token}`;
  } else if (tokenExpiry && new Date().getTime() >= Number(tokenExpiry)) {
    localStorage.removeItem('token');
    localStorage.removeItem('tokenExpiry');
    window.location.href = '/login';
  }
  return config;
});

// ✅ Response Interceptor for 401/403
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (error.response.status === 401 || error.response.status === 403) {
        localStorage.clear();
        window.location.href = '/login';
      } else if (error.response.status === 500) {
        console.error('Server error:', error.response.data || error.message);
        alert('Server error. Please try again later.');
      }
    } else {
      console.error('Network error:', error.message);
      alert('Network error. Please check your connection.');
    }
    return Promise.reject(error);
  }
);

export default instance;

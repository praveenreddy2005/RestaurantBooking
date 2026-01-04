// import axios from 'axios';

// const API = axios.create({
//   baseURL: 'http://localhost:5000/api',
//   timeout: 10000
// });

// // Auto-add token to every request
// API.interceptors.request.use((req) => {
//   const token = localStorage.getItem('token');
//   if (token) {
//     req.headers.Authorization = `Bearer ${token}`;
//   }
//   return req;
// });

// export const authAPI = {
//   login: (data) => API.post('/auth/login', data),
//   register: (data) => API.post('/auth/register', data)
// };

// export const bookingAPI = {
//   create: (data) => API.post('/bookings', data),
//   myBookings: () => API.get('/bookings/me'),
//   cancel: (id) => API.patch(`/bookings/${id}/cancel`)
// };

// export default API;

import axios from 'axios';

// ===============================
// Axios Instance
// ===============================
const API = axios.create({
  baseURL: 'http://localhost:5000/api', // Change to your production URL later
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// ===============================
// Request Interceptor - Add Token
// ===============================
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ===============================
// Response Interceptor - Handle Unauthorized
// ===============================
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token expired or missing
      localStorage.removeItem('token'); // clear invalid token
      alert('Session expired. Please log in again.');
      window.location.href = '/login'; // redirect to login
    }
    return Promise.reject(error);
  }
);

// ===============================
// Auth API
// ===============================
export const authAPI = {
  login: (data) => API.post('/auth/login', data),
  register: (data) => API.post('/auth/register', data),
  logout: () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  },
};

// ===============================
// Booking API
// ===============================
export const bookingAPI = {
  create: (data) => API.post('/bookings', data),
  myBookings: () => API.get('/bookings/me'),
  cancel: (id) => API.patch(`/bookings/${id}/cancel`),
};

// ===============================
// Payment API
// ===============================
export const paymentAPI = {
  pay: (booking_id) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in before making a payment.');
      window.location.href = '/login';
      return Promise.reject('No token found');
    }
    return API.post('/payments/create', { booking_id });
  },
};

// ===============================
// Export Default API
// ===============================
export default API;

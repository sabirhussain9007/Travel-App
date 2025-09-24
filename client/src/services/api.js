import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api'; // Adjust as needed

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

export const registerUser  = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

export const loginUser  = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const getHotels = async () => {
  const response = await api.get('/hotels');
  return response.data;
};

export const searchHotels = async (searchParams) => {
  const response = await api.get('/hotels/search', { params: searchParams });
  return response.data;
};

export const getHotelById = async (id) => {
  const response = await api.get(`/hotels/${id}`);
  return response.data;
};

export const createHotel = async (hotelData) => {
  const response = await api.post('/hotels', hotelData);
  return response.data;
};

export const updateHotel = async (id, hotelData) => {
  const response = await api.put(`/hotels/${id}`, hotelData);
  return response.data;
};

export const deleteHotel = async (id) => {
  const response = await api.delete(`/hotels/${id}`);
  return response.data;
};

export const createBooking = async (bookingData) => {
  const response = await api.post('/bookings', bookingData);
  return response.data;
};

export const getUserProfile = async () => {
  const response = await api.get('/users/profile');
  return response.data;
};

export const updateUserProfile = async (profileData) => {
  const response = await api.put('/users/profile', profileData);
  return response.data;
};



export default api;

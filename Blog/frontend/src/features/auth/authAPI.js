import axios from '../../services/axiosConfig';

export const registerUserAPI = async (userData) => {
  const response = await axios.post('/auth/register', userData);
  return response.data;
};

export const loginUserAPI = async (credentials) => {
  const response = await axios.post('/auth/login', credentials);
  return response.data;
};

export const fetchProfileAPI = async () => {
  const response = await axios.get('/auth/profile');
  return response.data;
};

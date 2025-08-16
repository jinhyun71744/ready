import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: '/api',
  timeout: 10000, //10s
  headers: {
    'Content-Type': 'application/json',
  },
});
export default axiosInstance;

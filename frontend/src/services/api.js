import axios from 'axios';
import { auth } from '../config/firebase';

const API_BASE_URL = 'http://localhost:5000/api';

const getHeaders = async () => {
  if (!auth.currentUser) return {};
  try {
    const token = await auth.currentUser.getIdToken();
    return { Authorization: `Bearer ${token}` };
  } catch (e) {
    return {};
  }
};

export const api = {
  getDashboard: async () => {
    const headers = await getHeaders();
    const response = await axios.get(`${API_BASE_URL}/user/dashboard`, { headers });
    return response.data;
  },

  updateProgress: async (updates) => {
    const headers = await getHeaders();
    const response = await axios.post(`${API_BASE_URL}/user/progress`, updates, { headers });
    return response.data;
  },
  
  logout: async () => {
    const headers = await getHeaders();
    const response = await axios.post(`${API_BASE_URL}/user/logout`, {}, { headers });
    return response.data;
  },

  onboard: async (topic, reason, confidence) => {
    const headers = await getHeaders();
    const response = await axios.post(`${API_BASE_URL}/tutor/onboard`, { topic, reason, confidence }, { headers });
    return response.data;
  },

  learn: async (chatHistory) => {
    const headers = await getHeaders();
    const response = await axios.post(`${API_BASE_URL}/tutor/learn`, { chatHistory }, { headers });
    return response.data;
  },

  quiz: async (chatHistory, level) => {
    const headers = await getHeaders();
    const response = await axios.post(`${API_BASE_URL}/tutor/quiz`, { chatHistory, level }, { headers });
    return response.data;
  }
};

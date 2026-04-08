import axiosInstance from './axiosInstance';

export const summarizeText = async (text, length = 'medium') => {
  const response = await axiosInstance.post('/summarize/text', { text, length });
  return response.data;
};

export const summarizeUrl = async (url, length = 'medium') => {
  const response = await axiosInstance.post('/summarize/url', { url, length });
  return response.data;
};

export const fetchHistory = async (page = 1, limit = 10) => {
  const response = await axiosInstance.get(`/summarize?page=${page}&limit=${limit}`);
  return response.data;
};

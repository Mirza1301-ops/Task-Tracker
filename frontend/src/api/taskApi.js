import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/tasks';

const client = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Builds a query string from filter/sort params, skipping empty values
const buildQuery = (params = {}) => {
  const query = Object.entries(params)
    .filter(([, value]) => value !== '' && value !== undefined && value !== null)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&');
  return query ? `?${query}` : '';
};

export const fetchTasks = async (params) => {
  const { data } = await client.get(buildQuery(params));
  return data.data;
};

export const createTask = async (task) => {
  const { data } = await client.post('/', task);
  return data.data;
};

export const updateTask = async (id, task) => {
  const { data } = await client.put(`/${id}`, task);
  return data.data;
};

export const deleteTask = async (id) => {
  const { data } = await client.delete(`/${id}`);
  return data;
};

export default client;

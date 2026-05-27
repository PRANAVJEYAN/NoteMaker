import api from './api';

export const fetchNotes = async (params = {}) => {
  const response = await api.get('/api/notes', { params });
  return response.data;
};

export const fetchNote = async (id) => {
  const response = await api.get(`/api/notes/${id}`);
  return response.data;
};

export const createNote = async (payload) => {
  const response = await api.post('/api/notes', payload);
  return response.data;
};

export const updateNote = async (id, payload) => {
  const response = await api.put(`/api/notes/${id}`, payload);
  return response.data;
};

export const deleteNote = async (id) => {
  const response = await api.delete(`/api/notes/${id}`);
  return response.data;
};

export const pinNote = async (id) => {
  const response = await api.patch(`/api/notes/pin/${id}`);
  return response.data;
};

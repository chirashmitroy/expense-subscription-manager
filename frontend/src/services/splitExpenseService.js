import API from './api';

export const splitExpenseService = {
  getAll: async () => {
    const res = await API.get('/split-expenses');
    return res.data;
  },

  create: async (splitExpenseData) => {
    const res = await API.post('/split-expenses', splitExpenseData);
    return res.data;
  },

  settle: async (splitId, userId) => {
    const res = await API.post('/split-expenses/settle', { splitId, userId });
    return res.data;
  },

  delete: async (id) => {
    const res = await API.delete(`/split-expenses/${id}`);
    return res.data;
  },

  getSummary: async () => {
    const res = await API.get('/split-expenses/summary');
    return res.data;
  }
};
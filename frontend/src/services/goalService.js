import API from './api';

export const goalService = {
  getAll: async () => {
    const res = await API.get('/goals');
    return res.data;
  },

  create: async (goalData) => {
    const res = await API.post('/goals', goalData);
    return res.data;
  },

  addToGoal: async (id, amount, description) => {
    const res = await API.post(`/goals/${id}/add`, { amount, description });
    return res.data;
  },

  withdrawFromGoal: async (id, amount, description) => {
    const res = await API.post(`/goals/${id}/withdraw`, { amount, description });
    return res.data;
  },

  update: async (id, goalData) => {
    const res = await API.put(`/goals/${id}`, goalData);
    return res.data;
  },

  delete: async (id) => {
    const res = await API.delete(`/goals/${id}`);
    return res.data;
  },

  getStats: async () => {
    const res = await API.get('/goals/stats');
    return res.data;
  }
};
import API from './api';

export const dashboardService = {
  getMonthlyData: async (month, year) => {
    const res = await API.get(`/dashboard/monthly?month=${month}&year=${year}`);
    return res.data;
  },

  getBudget: async () => {
    const res = await API.get('/budget');
    return res.data.budget;
  },

  setBudget: async (budget) => {
    const res = await API.post('/budget/set', { budget });
    return res.data;
  }
};
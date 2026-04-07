import API from './api';

export const subscriptionService = {
  getAll: async () => {
    const res = await API.get('/subscriptions');
    return res.data;
  },

  create: async (subscriptionData) => {
    const res = await API.post('/subscriptions', subscriptionData);
    return res.data;
  },

  update: async (id, subscriptionData) => {
    const res = await API.put(`/subscriptions/${id}`, subscriptionData);
    return res.data;
  },

  delete: async (id) => {
    const res = await API.delete(`/subscriptions/${id}`);
    return res.data;
  },

  calculateNextBilling: (startDate, cycle) => {
    const date = new Date(startDate);

    switch (cycle) {
      case "1-month":
        date.setMonth(date.getMonth() + 1);
        break;
      case "3-months":
        date.setMonth(date.getMonth() + 3);
        break;
      case "6-months":
        date.setMonth(date.getMonth() + 6);
        break;
      case "1-year":
        date.setFullYear(date.getFullYear() + 1);
        break;
      default:
        date.setMonth(date.getMonth() + 1);
    }

    return date.toISOString().split("T")[0];
  }
};
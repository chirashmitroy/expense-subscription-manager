import API from './api';

export const authService = {
  getProfile: async () => {
    const res = await API.get('/auth/profile');
    return res.data;
  },

  updateProfile: async (profileData) => {
    const res = await API.put('/auth/profile', profileData);
    return res.data;
  },

  changePassword: async (passwordData) => {
    const res = await API.put('/auth/change-password', passwordData);
    return res.data;
  },

  deleteAccount: async () => {
    const res = await API.delete('/auth/profile');
    return res.data;
  }
};
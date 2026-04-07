import API from './api';

export const expenseService = {
  getAll: async () => {
    const res = await API.get('/expenses');
    return res.data;
  },

  create: async (expenseData) => {
    const res = await API.post('/expenses', expenseData);
    return res.data;
  },

  update: async (id, expenseData) => {
    const res = await API.put(`/expenses/${id}`, expenseData);
    return res.data;
  },

  delete: async (id) => {
    const res = await API.delete(`/expenses/${id}`);
    return res.data;
  },

  // Recurring expenses
  createRecurring: async (recurringData) => {
    const res = await API.post('/expenses/recurring', recurringData);
    return res.data;
  },

  getRecurring: async () => {
    const res = await API.get('/expenses/recurring');
    return res.data;
  },

  deleteRecurring: async (id) => {
    const res = await API.delete(`/expenses/recurring/${id}`);
    return res.data;
  },

  exportCSV: async (month, year) => {
    const token = localStorage.getItem('token');
    const response = await fetch(
      `http://localhost:5000/api/export/csv?month=${month}&year=${year}`,
      {
        headers: {
          'x-auth-token': token
        }
      }
    );
    
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expenses-${month}-${year}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  },

  exportPDF: async (month, year) => {
    const token = localStorage.getItem('token');
    const response = await fetch(
      `http://localhost:5000/api/pdf/expense-report?month=${month}&year=${year}`,
      {
        headers: {
          'x-auth-token': token
        }
      }
    );
    
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expense-report-${month}-${year}.pdf`;
    a.click();
    window.URL.revokeObjectURL(url);
  }
};
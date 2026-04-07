import React, { useState, useEffect } from "react";
import { Download, FileText } from "lucide-react";
import Navbar from "../components/Navbar";
import ExpenseForm from "../components/ExpenseForm";
import SearchFilter from "../components/SearchFilter";
import ExpenseTable from "../components/ExpenseTable";
import { expenseService } from "../services/expenseService";

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [formData, setFormData] = useState({
    amount: "",
    category: "Food",
    description: "",
    date: new Date().toISOString().split("T")[0],
  });
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [isExporting, setIsExporting] = useState(false);

  const categories = [
    "Food",
    "Transport",
    "Entertainment",
    "Bills",
    "Shopping",
    "Healthcare",
    "Other",
  ];

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const data = await expenseService.getAll();
      setExpenses(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await expenseService.update(editId, formData);
        setEditId(null);
      } else {
        await expenseService.create(formData);
      }
      resetForm();
      fetchExpenses();
    } catch (err) {
      console.error(err);
      alert('Failed to save expense');
    }
  };

  const handleEdit = (expense) => {
    setFormData({
      amount: expense.amount,
      category: expense.category,
      description: expense.description,
      date: new Date(expense.date).toISOString().split("T")[0],
    });
    setEditId(expense._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    try {
      await expenseService.delete(id);
      fetchExpenses();
    } catch (err) {
      console.error(err);
      alert('Failed to delete expense');
    }
  };

  const handleExport = async (type) => {
    setIsExporting(true);
    const month = new Date().getMonth() + 1;
    const year = new Date().getFullYear();
    
    try {
      if (type === 'csv') {
        await expenseService.exportCSV(month, year);
      } else {
        await expenseService.exportPDF(month, year);
      }
    } catch (err) {
      console.error(err);
      alert('Export failed');
    } finally {
      setIsExporting(false);
    }
  };

  const handleCancel = () => {
    setEditId(null);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      amount: "",
      category: "Food",
      description: "",
      date: new Date().toISOString().split("T")[0],
    });
  };

  const filteredExpenses = expenses.filter((exp) => {
    const matchesSearch = exp.description
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      filterCategory === "All" || exp.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const totalAmount = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />

      <div className="container mx-auto px-6 pb-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">Expenses</h1>
              <p className="text-slate-600">Track and manage all your expenses</p>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleExport('csv')}
                disabled={isExporting}
                className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                <Download size={18} />
                Export CSV
              </button>
              <button
                onClick={() => handleExport('pdf')}
                disabled={isExporting}
                className="flex items-center gap-2 px-4 py-2.5 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                <FileText size={18} />
                Export PDF
              </button>
            </div>
          </div>
        </div>

        {/* Total Display */}
        {filteredExpenses.length > 0 && (
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 mb-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-indigo-100 text-sm mb-1">
                  {filterCategory === 'All' ? 'Total Expenses' : `${filterCategory} Expenses`}
                </p>
                <p className="text-4xl font-bold">₹{totalAmount.toLocaleString('en-IN')}</p>
              </div>
              <div className="text-right">
                <p className="text-indigo-100 text-sm">{filteredExpenses.length} transactions</p>
              </div>
            </div>
          </div>
        )}

        <SearchFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filterCategory={filterCategory}
          onCategoryChange={setFilterCategory}
          categories={categories}
        />

        <ExpenseForm
          formData={formData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          editId={editId}
          categories={categories}
        />

        <ExpenseTable
          expenses={filteredExpenses}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
};

export default Expenses;
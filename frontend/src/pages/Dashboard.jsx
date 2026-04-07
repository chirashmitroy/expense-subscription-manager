import { useState, useEffect, useCallback } from "react";
import {
  Wallet,
  CreditCard,
  Target,
  Calendar,
  TrendingUp,
  Filter,
} from "lucide-react";
import ExpenseChart from "../components/ExpenseChart";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import Modal from "../components/Modal";
import SubscriptionTimeline from "../components/SubscriptionTimeline";
import { dashboardService } from "../services/dashboardService";
import GoalProgressChart from "../components/GoalProgressChart";
import { goalService } from "../services/goalService";

const Dashboard = () => {
  const [data, setData] = useState({
    totalExpenses: 0,
    totalSubscriptions: 0,
    categoryData: {},
    upcomingSubscriptions: [],
  });
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [budget, setBudget] = useState(0);
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [budgetInput, setBudgetInput] = useState("");
  const [goals, setGoals] = useState([]);

  const fetchDashboardData = useCallback(async () => {
    try {
      const result = await dashboardService.getMonthlyData(
        selectedMonth,
        selectedYear,
      );
      setData(result);
    } catch (err) {
      console.error(err);
    }
  }, [selectedMonth, selectedYear]);

  const fetchBudget = useCallback(async () => {
    try {
      const budgetData = await dashboardService.getBudget();
      setBudget(budgetData);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchGoals = useCallback(async () => {
    try {
      const data = await goalService.getAll();
      setGoals(data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const saveBudget = async () => {
    if (!budgetInput || budgetInput <= 0) {
      alert("Please enter a valid budget amount");
      return;
    }

    try {
      await dashboardService.setBudget(budgetInput);
      setBudget(budgetInput);
      setShowBudgetModal(false);
      setBudgetInput("");
    } catch (err) {
      console.error(err);
      alert("Failed to save budget");
    }
  };

  useEffect(() => {
    fetchDashboardData();
    fetchBudget();
    fetchGoals();
  }, [fetchDashboardData, fetchBudget, fetchGoals]);

  const subscriptionStats = {
    total: data.upcomingSubscriptions.length,
    mostExpensive:
      data.upcomingSubscriptions.length > 0
        ? Math.max(...data.upcomingSubscriptions.map((s) => s.amount))
        : 0,
    average:
      data.upcomingSubscriptions.length > 0
        ? Math.round(
            data.upcomingSubscriptions.reduce((sum, s) => sum + s.amount, 0) /
              data.upcomingSubscriptions.length,
          )
        : 0,
    dueThisMonth: data.upcomingSubscriptions.filter((s) => {
      const nextBilling = new Date(s.nextBillingDate);
      return nextBilling.getMonth() === new Date().getMonth();
    }).length,
  };

  const remainingBudget = budget - data.totalExpenses;
  const budgetPercentage = budget > 0 ? (data.totalExpenses / budget) * 100 : 0;

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />

      <div className="container mx-auto px-6 pb-12">
        {/* Header with filters */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">
                Dashboard
              </h1>
              <p className="text-slate-600">
                Welcome back! Here's your financial overview
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Filter className="text-slate-400" size={20} />
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none bg-white"
              >
                {monthNames.map((month, i) => (
                  <option key={i + 1} value={i + 1}>
                    {month}
                  </option>
                ))}
              </select>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none bg-white"
              >
                {[2024, 2025, 2026, 2027].map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Main stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="Total Expenses"
            value={`₹${data.totalExpenses.toLocaleString("en-IN")}`}
            icon={Wallet}
            color="blue"
          />

          <StatCard
            title="Total Subscriptions"
            value={`₹${data.totalSubscriptions.toLocaleString("en-IN")}`}
            icon={CreditCard}
            color="purple"
          />

          <StatCard
            title="Monthly Budget"
            value={`₹${budget.toLocaleString("en-IN")}`}
            icon={Target}
            color="green"
          >
            <button
              onClick={() => setShowBudgetModal(true)}
              className="text-sm text-indigo-600 hover:text-indigo-700 font-medium mt-2 inline-flex items-center gap-1"
            >
              {budget > 0 ? "Update Budget" : "Set Budget"}
            </button>

            {budget > 0 && (
              <div className="mt-3 space-y-2">
                {/* Progress Bar */}
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      budgetPercentage > 100
                        ? "bg-red-500"
                        : budgetPercentage > 80
                          ? "bg-orange-500"
                          : "bg-green-500"
                    }`}
                    style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
                  ></div>
                </div>

                <div className="flex justify-between text-xs">
                  <span className="text-slate-600">
                    Remaining: ₹{remainingBudget.toLocaleString("en-IN")}
                  </span>
                  <span
                    className={`font-semibold ${
                      budgetPercentage > 100
                        ? "text-red-600"
                        : budgetPercentage > 80
                          ? "text-orange-600"
                          : "text-green-600"
                    }`}
                  >
                    {budgetPercentage.toFixed(0)}%
                  </span>
                </div>

                {data.totalExpenses > budget && (
                  <p className="text-xs text-red-600 font-semibold flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                    Over budget by ₹
                    {Math.abs(remainingBudget).toLocaleString("en-IN")}!
                  </p>
                )}
              </div>
            )}
          </StatCard>
        </div>

        {/* Charts */}
        <ExpenseChart categoryData={data.categoryData} />
        <GoalProgressChart goals={goals} />

        {/* Subscription Analytics */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="text-purple-600" size={24} />
            <h2 className="text-2xl font-bold text-slate-900">
              Subscription Analytics
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Subscriptions"
              value={subscriptionStats.total}
              color="purple"
              gradient
            />
            <StatCard
              title="Most Expensive"
              value={`₹${subscriptionStats.mostExpensive.toLocaleString(
                "en-IN",
              )}`}
              color="pink"
              gradient
            />
            <StatCard
              title="Average Cost"
              value={`₹${subscriptionStats.average.toLocaleString("en-IN")}`}
              color="blue"
              gradient
            />
            <StatCard
              title="Due This Month"
              value={subscriptionStats.dueThisMonth}
              color="orange"
              gradient
            />
          </div>
        </div>

        {/* Timeline */}
        <SubscriptionTimeline subscriptions={data.upcomingSubscriptions} />

        {/* Category Breakdown & Upcoming Subscriptions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Category Breakdown */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              Category Breakdown
            </h3>
            {Object.keys(data.categoryData).length > 0 ? (
              <div className="space-y-3">
                {Object.entries(data.categoryData)
                  .sort(([, a], [, b]) => b - a)
                  .map(([category, amount]) => {
                    const percentage = (
                      (amount / data.totalExpenses) *
                      100
                    ).toFixed(1);
                    return (
                      <div key={category} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium text-slate-700">
                            {category}
                          </span>
                          <span className="font-semibold text-slate-900">
                            ₹{amount.toLocaleString("en-IN")} ({percentage}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2">
                          <div
                            className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            ) : (
              <div className="text-center py-12">
                <Wallet className="mx-auto text-slate-300 mb-3" size={48} />
                <p className="text-slate-500">No expenses yet</p>
              </div>
            )}
          </div>

          {/* Upcoming Subscriptions List */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-slate-900">
                All Subscriptions
              </h3>
              <span className="text-sm text-slate-500">
                {data.upcomingSubscriptions.length} active
              </span>
            </div>

            {data.upcomingSubscriptions.length > 0 ? (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {data.upcomingSubscriptions.map((sub) => (
                  <div
                    key={sub._id}
                    className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-xl transition-colors border border-slate-100"
                  >
                    <div>
                      <p className="font-semibold text-slate-900">{sub.name}</p>
                      <p className="text-xs text-slate-500">
                        Next:{" "}
                        {new Date(sub.nextBillingDate).toLocaleDateString(
                          "en-IN",
                        )}
                      </p>
                    </div>
                    <span className="font-bold text-indigo-600">
                      ₹{sub.amount.toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <CreditCard className="mx-auto text-slate-300 mb-3" size={48} />
                <p className="text-slate-500">No subscriptions yet</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Budget Modal */}
      <Modal
        isOpen={showBudgetModal}
        onClose={() => {
          setShowBudgetModal(false);
          setBudgetInput("");
        }}
        title={budget > 0 ? "Update Monthly Budget" : "Set Monthly Budget"}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Budget Amount (₹)
            </label>
            <input
              type="number"
              placeholder="Enter your monthly budget"
              value={budgetInput}
              onChange={(e) => setBudgetInput(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              min="0"
              step="100"
            />
            <p className="mt-2 text-xs text-slate-500">
              Set a realistic budget to track your spending
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={saveBudget}
              className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              {budget > 0 ? "Update" : "Set Budget"}
            </button>
            <button
              onClick={() => {
                setShowBudgetModal(false);
                setBudgetInput("");
              }}
              className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-xl font-semibold hover:bg-slate-200 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Dashboard;

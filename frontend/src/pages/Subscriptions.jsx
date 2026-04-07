import React, { useState, useEffect } from "react";
import { CreditCard, TrendingUp } from "lucide-react";
import Navbar from "../components/Navbar";
import SubscriptionForm from "../components/SubscriptionForm";
import SubscriptionTable from "../components/SubscriptionTable";
import StatCard from "../components/StatCard";
import { subscriptionService } from "../services/subscriptionService";

const Subscriptions = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    billingCycle: "1-month",
    startDate: "",
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const fetchSubscriptions = async () => {
    try {
      const data = await subscriptionService.getAll();
      setSubscriptions(data);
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
      const nextBillingDate = subscriptionService.calculateNextBilling(
        formData.startDate,
        formData.billingCycle
      );
      const dataToSend = {
        ...formData,
        nextBillingDate,
      };

      if (editId) {
        await subscriptionService.update(editId, dataToSend);
        setEditId(null);
      } else {
        await subscriptionService.create(dataToSend);
      }
      resetForm();
      fetchSubscriptions();
    } catch (err) {
      console.error(err);
      alert('Failed to save subscription');
    }
  };

  const handleEdit = (sub) => {
    setFormData({
      name: sub.name,
      amount: sub.amount,
      billingCycle: sub.billingCycle,
      startDate: sub.startDate
        ? new Date(sub.startDate).toISOString().split("T")[0]
        : new Date(sub.createdAt).toISOString().split("T")[0],
    });
    setEditId(sub._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    try {
      await subscriptionService.delete(id);
      fetchSubscriptions();
    } catch (err) {
      console.error(err);
      alert('Failed to delete subscription');
    }
  };

  const handleCancel = () => {
    setEditId(null);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: "",
      amount: "",
      billingCycle: "1-month",
      startDate: "",
    });
  };

  // Calculate stats
  const totalMonthly = subscriptions.reduce((sum, sub) => {
    const cycles = { '1-month': 1, '3-months': 3, '6-months': 6, '1-year': 12 };
    const monthlyAmount = sub.amount / (cycles[sub.billingCycle] || 1);
    return sum + monthlyAmount;
  }, 0);

  const totalYearly = totalMonthly * 12;

  const mostExpensive = subscriptions.length > 0
    ? Math.max(...subscriptions.map(s => s.amount))
    : 0;

  const dueThisMonth = subscriptions.filter(sub => {
    const nextBilling = new Date(sub.nextBillingDate);
    const now = new Date();
    return nextBilling.getMonth() === now.getMonth() && 
           nextBilling.getFullYear() === now.getFullYear();
  }).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />

      <div className="container mx-auto px-6 pb-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Subscriptions</h1>
          <p className="text-slate-600">Manage all your recurring subscriptions in one place</p>
        </div>

        {/* Stats */}
        {subscriptions.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Monthly Cost"
              value={`₹${totalMonthly.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`}
              color="purple"
              gradient
              icon={CreditCard}
            />
            <StatCard
              title="Yearly Cost"
              value={`₹${totalYearly.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`}
              color="blue"
              gradient
              icon={TrendingUp}
            />
            <StatCard
              title="Most Expensive"
              value={`₹${mostExpensive.toLocaleString('en-IN')}`}
              color="pink"
              gradient
            />
            <StatCard
              title="Due This Month"
              value={dueThisMonth}
              color="orange"
              gradient
            />
          </div>
        )}

        <SubscriptionForm
          formData={formData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          editId={editId}
        />

        <SubscriptionTable
          subscriptions={subscriptions}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
};

export default Subscriptions;
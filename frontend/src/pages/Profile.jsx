import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, CheckCircle, XCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import ProfileInfo from '../components/ProfileInfo';
import PasswordChange from '../components/PasswordChange';
import AccountStats from '../components/AccountStats';
import DangerZone from '../components/DangerZone';
import { authService } from '../services/authService';

const Profile = () => {
  const [user, setUser] = useState({ name: '', email: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const navigate = useNavigate();

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const data = await authService.getProfile();
      setUser(data);
      setFormData({ name: data.name, email: data.email });
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    setFormData({ name: user.name, email: user.email });
    setMessage({ type: '', text: '' });
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const updatedUser = await authService.updateProfile(formData);
      setUser(updatedUser);
      setIsEditing(false);
      showMessage('success', 'Profile updated successfully!');
    } catch (err) {
      showMessage('error', err.response?.data?.msg || 'Update failed');
    }
  };

  const handlePasswordToggle = () => {
    setShowPasswordForm(!showPasswordForm);
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setMessage({ type: '', text: '' });
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      showMessage('error', 'Passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      showMessage('error', 'Password must be at least 6 characters');
      return;
    }

    try {
      await authService.changePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      });
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setShowPasswordForm(false);
      showMessage('success', 'Password changed successfully!');
    } catch (err) {
      showMessage('error', err.response?.data?.msg || 'Password change failed');
    }
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('⚠️ Are you absolutely sure you want to delete your account?\n\nThis will permanently delete:\n• All expenses\n• All subscriptions\n• All recurring expenses\n• All split expenses\n• All savings goals\n• Your profile data\n\nThis action CANNOT be undone!')) {
      try {
        await authService.deleteAccount();
        localStorage.removeItem('token');
        navigate('/');
      } catch (err) {
        showMessage('error', 'Failed to delete account');
      }
    }
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />

      <div className="container mx-auto px-6 pb-12 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <User className="text-white" size={24} />
            </div>
            <h1 className="text-4xl font-bold text-slate-900">Profile Settings</h1>
          </div>
          <p className="text-slate-600">Manage your account settings and preferences</p>
        </div>

        {/* Success/Error Message */}
        {message.text && (
          <div className={`p-4 mb-6 rounded-xl flex items-center gap-3 animate-fadeIn ${
            message.type === 'success' 
              ? 'bg-green-50 border-2 border-green-200' 
              : 'bg-red-50 border-2 border-red-200'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
            ) : (
              <XCircle className="text-red-600 flex-shrink-0" size={24} />
            )}
            <p className={`font-medium ${
              message.type === 'success' ? 'text-green-800' : 'text-red-800'
            }`}>
              {message.text}
            </p>
          </div>
        )}

        <ProfileInfo
          user={user}
          isEditing={isEditing}
          formData={formData}
          onFormChange={setFormData}
          onSave={handleProfileUpdate}
          onToggleEdit={handleEditToggle}
        />

        <PasswordChange
          showForm={showPasswordForm}
          passwordData={passwordData}
          onPasswordChange={setPasswordData}
          onSubmit={handlePasswordChange}
          onToggle={handlePasswordToggle}
        />

        <AccountStats user={user} />

        <DangerZone onDeleteAccount={handleDeleteAccount} />
      </div>
    </div>
  );
};

export default Profile;
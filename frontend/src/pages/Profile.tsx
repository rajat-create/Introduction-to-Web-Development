import React from 'react';
import { useAuthStore } from '../store/authStore';
import { User, Mail, DollarSign, Shield, Settings } from 'lucide-react';

const Profile: React.FC = () => {
  const { user } = useAuthStore();

  const formatCurrency = (amount?: number) => {
    if (!amount) return 'Not specified';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getRiskToleranceColor = (tolerance?: string) => {
    switch (tolerance) {
      case 'low':
        return 'text-green-600 bg-green-100';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100';
      case 'high':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getRiskToleranceLabel = (tolerance?: string) => {
    switch (tolerance) {
      case 'low':
        return 'Conservative';
      case 'medium':
        return 'Moderate';
      case 'high':
        return 'Aggressive';
      default:
        return 'Not specified';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Profile Settings</h1>
        <p className="text-gray-600 mt-1">
          Manage your account and financial preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Personal Information
            </h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label">Full Name</label>
                  <div className="mt-1 flex items-center">
                    <User className="h-5 w-5 text-gray-400 mr-2" />
                    <input
                      type="text"
                      value={user?.full_name || ''}
                      className="input"
                      placeholder="Your full name"
                    />
                  </div>
                </div>
                <div>
                  <label className="label">Email Address</label>
                  <div className="mt-1 flex items-center">
                    <Mail className="h-5 w-5 text-gray-400 mr-2" />
                    <input
                      type="email"
                      value={user?.email || ''}
                      className="input"
                      disabled
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Financial Profile */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Financial Profile
            </h2>
            <div className="space-y-4">
              <div>
                <label className="label">Monthly Income</label>
                <div className="mt-1 flex items-center">
                  <DollarSign className="h-5 w-5 text-gray-400 mr-2" />
                  <input
                    type="number"
                    value={user?.monthly_income || ''}
                    className="input"
                    placeholder="Enter your monthly income"
                    step="0.01"
                  />
                </div>
              </div>
              <div>
                <label className="label">Risk Tolerance</label>
                <div className="mt-1 flex items-center">
                  <Shield className="h-5 w-5 text-gray-400 mr-2" />
                  <select className="input">
                    <option value="low" selected={user?.risk_tolerance === 'low'}>
                      Conservative - Low Risk
                    </option>
                    <option value="medium" selected={user?.risk_tolerance === 'medium'}>
                      Moderate - Balanced Risk
                    </option>
                    <option value="high" selected={user?.risk_tolerance === 'high'}>
                      Aggressive - High Risk
                    </option>
                  </select>
                </div>
              </div>
              <div className="pt-4">
                <button className="btn-primary">
                  Save Changes
                </button>
              </div>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Notification Preferences
            </h2>
            <div className="space-y-3">
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                <span className="ml-2 text-sm text-gray-700">Email notifications for bill reminders</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                <span className="ml-2 text-sm text-gray-700">Weekly financial summary</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                <span className="ml-2 text-sm text-gray-700">Budget alerts and warnings</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                <span className="ml-2 text-sm text-gray-700">Investment opportunities</span>
              </label>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Profile Summary */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-center">
              <div className="h-20 w-20 rounded-full bg-gray-300 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-gray-600">
                  {user?.full_name?.charAt(0) || user?.email?.charAt(0) || 'U'}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                {user?.full_name || 'User'}
              </h3>
              <p className="text-sm text-gray-500">{user?.email}</p>
              <div className="mt-4 space-y-2 text-left">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Status</span>
                  <span className="text-sm font-medium text-green-600">
                    {user?.is_verified ? 'Verified' : 'Unverified'}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Income</span>
                  <span className="text-sm font-medium text-gray-900">
                    {formatCurrency(user?.monthly_income)}
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-sm text-gray-600">Risk Level</span>
                  <span className={`text-sm font-medium px-2 py-1 rounded-full ${getRiskToleranceColor(user?.risk_tolerance)}`}>
                    {getRiskToleranceLabel(user?.risk_tolerance)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <button className="w-full flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                <Settings className="h-4 w-4 mr-2" />
                Account Settings
              </button>
              <button className="w-full flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                <Shield className="h-4 w-4 mr-2" />
                Security & Privacy
              </button>
              <button className="w-full flex items-center px-4 py-2 text-sm font-medium text-red-600 bg-white border border-red-300 rounded-md hover:bg-red-50">
                <User className="h-4 w-4 mr-2" />
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
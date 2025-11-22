import React from 'react';

const Budget: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Budget Management</h1>
        <p className="text-gray-600 mt-1">
          Create and track budgets for different spending categories.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Budget Tracking Coming Soon
          </h3>
          <p className="text-gray-500">
            This page will include budget creation, progress tracking, and spending alerts.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Budget;
import React from 'react';

const Transactions: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
        <p className="text-gray-600 mt-1">
          Manage and track all your income and expenses.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Transactions Page Coming Soon
          </h3>
          <p className="text-gray-500">
            This page will include transaction management, categorization, and analytics.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Transactions;
import React from 'react';

const Investments: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Investments</h1>
        <p className="text-gray-600 mt-1">
          Track your portfolio performance and get AI-powered investment recommendations.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Investment Portfolio Coming Soon
          </h3>
          <p className="text-gray-500">
            This page will include portfolio management, real-time price updates, and investment analytics.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Investments;
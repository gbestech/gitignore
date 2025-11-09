import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import MainLayout from './Layout/Layout';

const CustomerDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get('/api/dashboard/customer/');
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <MainLayout userType="customer">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-bank-primary"></div>
        </div>
      </MainLayout>
    );
  }

  const totalBalance = dashboardData?.total_balance || 0;

  return (
    <MainLayout userType="customer">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.first_name}!</h1>
        <p className="text-gray-600">Here's your financial overview</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card p-6 bg-gradient-to-r from-bank-primary to-blue-600 text-white">
          <h3 className="text-lg font-semibold">Total Balance</h3>
          <p className="text-3xl font-bold mt-2">
            ${parseFloat(totalBalance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-sm opacity-90">Across all accounts</p>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900">Accounts</h3>
          <p className="text-3xl font-bold text-bank-primary mt-2">
            {dashboardData?.account_count || 0}
          </p>
          <p className="text-sm text-gray-500">Active accounts</p>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
          <p className="text-3xl font-bold text-bank-success mt-2">
            {dashboardData?.recent_transactions?.length || 0}
          </p>
          <p className="text-sm text-gray-500">This month</p>
        </div>
      </div>

      {/* Accounts and Transactions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Accounts Section */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Accounts</h2>
          <div className="space-y-4">
            {dashboardData?.accounts?.map(account => (
              <div key={account.id} className="card p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {account.account_type_display}
                    </h3>
                    <p className="text-sm text-gray-500">{account.account_number}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${account.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                    {account.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="mt-4">
                  <p className="text-2xl font-bold text-gray-900">
                    ${parseFloat(account.balance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-sm text-gray-500">Current Balance</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Transactions</h2>
          <div className="card">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {dashboardData?.recent_transactions?.map(transaction => (
                    <tr key={transaction.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(transaction.timestamp).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${transaction.transaction_type === 'deposit'
                            ? 'bg-green-100 text-green-800'
                            : transaction.transaction_type === 'withdrawal'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                          {transaction.transaction_type_display}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${parseFloat(transaction.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default CustomerDashboard;
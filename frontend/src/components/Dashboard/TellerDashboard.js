import React, { useState, useEffect } from 'react';

const TellerDashboard = () => {
    const [dashboardData, setDashboardData] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate data fetch
        setTimeout(() => {
            setDashboardData({
                recent_transactions: [
                    { id: 1, account_number: '1234567890', type: 'Deposit', amount: 1000, timestamp: '2024-01-15 10:30' },
                    { id: 2, account_number: '0987654321', type: 'Withdrawal', amount: 500, timestamp: '2024-01-15 09:15' },
                ],
                pending_loans: [
                    { id: 1, customer: 'John Doe', amount: 5000, type: 'Personal' },
                ]
            });
            setLoading(false);
        }, 1000);
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Teller Dashboard 🏦</h1>
                <p className="text-gray-600">Customer service and transaction management</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Recent Transactions */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Transactions</h2>
                    <div className="space-y-3">
                        {dashboardData.recent_transactions?.map((transaction) => (
                            <div key={transaction.id} className="p-3 bg-gray-50 rounded-lg">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="font-medium text-gray-800">Acc: {transaction.account_number}</p>
                                        <p className="text-sm text-gray-600">{transaction.type}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className={`font-semibold ${transaction.type === 'Deposit' ? 'text-green-600' : 'text-red-600'
                                            }`}>
                                            ${transaction.amount}
                                        </p>
                                        <p className="text-xs text-gray-500">{transaction.timestamp}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pending Loans */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Pending Loan Applications</h2>
                    <div className="space-y-3">
                        {dashboardData.pending_loans?.map((loan) => (
                            <div key={loan.id} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="font-medium text-gray-800">{loan.customer}</p>
                                        <p className="text-sm text-gray-600">{loan.type} Loan</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-gray-800">${loan.amount}</p>
                                        <button className="mt-1 px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700">
                                            Review
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Teller Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Teller Actions</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <button className="p-4 bg-green-50 rounded-lg text-green-700 hover:bg-green-100 transition-colors duration-200">
                        <span className="text-2xl mb-2 block">📥</span>
                        Process Deposit
                    </button>
                    <button className="p-4 bg-red-50 rounded-lg text-red-700 hover:bg-red-100 transition-colors duration-200">
                        <span className="text-2xl mb-2 block">📤</span>
                        Process Withdrawal
                    </button>
                    <button className="p-4 bg-blue-50 rounded-lg text-blue-700 hover:bg-blue-100 transition-colors duration-200">
                        <span className="text-2xl mb-2 block">🔄</span>
                        Fund Transfer
                    </button>
                    <button className="p-4 bg-purple-50 rounded-lg text-purple-700 hover:bg-purple-100 transition-colors duration-200">
                        <span className="text-2xl mb-2 block">👥</span>
                        Customer Search
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TellerDashboard;
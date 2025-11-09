
// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../../context/AuthContext';
// import axios from 'axios';
// import './hideScrollbar.css'; // 👈 Add this small CSS file (see below)
// const CustomerDashboard = () => {
//     const [dashboardData, setDashboardData] = useState({});
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState('');
//     const [showDepositModal, setShowDepositModal] = useState(false);
//     const [showTransferModal, setShowTransferModal] = useState(false);
//     const [depositData, setDepositData] = useState({
//         account: '',
//         amount: '',
//         description: ''
//     });
//     const [transferData, setTransferData] = useState({
//         from_account: '',
//         to_account: '',
//         amount: '',
//         description: ''
//     });
//     const [actionLoading, setActionLoading] = useState(false);
//     const [actionError, setActionError] = useState('');
//     const [actionSuccess, setActionSuccess] = useState('');
//     const { user } = useAuth();

//     useEffect(() => {
//         fetchDashboardData();
//     }, []);

//     const fetchDashboardData = async () => {
//         try {
//             const token = localStorage.getItem('token');
//             console.log('Fetching dashboard data...');

//             const response = await axios.get('http://localhost:8000/api/banking/dashboard/customer/', {
//                 headers: {
//                     'Authorization': `Token ${token}`,
//                 },
//             });

//             console.log('Dashboard API Response:', response.data);

//             if (response.data) {
//                 setDashboardData(response.data);
//             }
//         } catch (error) {
//             console.error('Error fetching dashboard data:', error);
//             console.error('Error response:', error.response);
//             setError('Failed to load dashboard data');
//         } finally {
//             setLoading(false);
//         }
//     };

//    const handleDeposit = async (e) => {
//     e.preventDefault();
//     setActionLoading(true);
//     setActionError('');
//     setActionSuccess('');

//     try {
//         const token = localStorage.getItem('token');
        
//         // Prepare deposit data
//         const depositPayload = {
//             account_number: depositData.account,
//             amount: parseFloat(depositData.amount),
//             description: depositData.description || `Deposit to ${depositData.account}`
//         };

//         console.log('Sending deposit data:', depositPayload); // Debug

//         const response = await axios.post(
//             'http://localhost:8000/api/banking/transactions/deposit/',
//             depositPayload,
//             {
//                 headers: {
//                     'Authorization': `Token ${token}`,
//                     'Content-Type': 'application/json',
//                 },
//             }
//         );

//         console.log('Deposit response:', response.data);
//         setActionSuccess('Deposit successful!');
        
//         // Reset form and close modal after success
//         setTimeout(() => {
//             setShowDepositModal(false);
//             setDepositData({ account: '', amount: '', description: '' });
//             setActionSuccess('');
//             fetchDashboardData(); // Refresh dashboard data
//         }, 2000);

//     } catch (error) {
//         console.error('Deposit error:', error);
//         console.error('Error response:', error.response?.data); // Debug
        
//         if (error.response?.data?.error) {
//             setActionError(error.response.data.error);
//         } else if (error.response?.data?.detail) {
//             setActionError(error.response.data.detail);
//         } else if (error.response?.data) {
//             // Handle validation errors
//             const errors = Object.values(error.response.data).flat();
//             setActionError(errors.join(', '));
//         } else {
//             setActionError('Deposit failed. Please try again.');
//         }
//     } finally {
//         setActionLoading(false);
//     }
// };

//     const handleTransfer = async (e) => {
//         e.preventDefault();
//         setActionLoading(true);
//         setActionError('');
//         setActionSuccess('');

//         try {
//             const token = localStorage.getItem('token');
//             const response = await axios.post(
//                 'http://localhost:8000/api/banking/transactions/transfer/',
//                 {
//                     from_account: transferData.from_account,
//                     to_account: transferData.to_account,
//                     amount: parseFloat(transferData.amount),
//                     description: transferData.description
//                 },
//                 {
//                     headers: {
//                         'Authorization': `Token ${token}`,
//                     },
//                 }
//             );

//             console.log('Transfer response:', response.data);
//             setActionSuccess('Transfer successful!');

//             // Reset form and close modal after success
//             setTimeout(() => {
//                 setShowTransferModal(false);
//                 setTransferData({ from_account: '', to_account: '', amount: '', description: '' });
//                 setActionSuccess('');
//                 fetchDashboardData(); // Refresh dashboard data
//             }, 2000);

//         } catch (error) {
//             console.error('Transfer error:', error);
//             setActionError(error.response?.data?.error || 'Transfer failed. Please try again.');
//         } finally {
//             setActionLoading(false);
//         }
//     };

//     const resetModals = () => {
//         setShowDepositModal(false);
//         setShowTransferModal(false);
//         setDepositData({ account: '', amount: '', description: '' });
//         setTransferData({ from_account: '', to_account: '', amount: '', description: '' });
//         setActionError('');
//         setActionSuccess('');
//     };

//     if (loading) {
//         return (
//             <div className="flex justify-center items-center h-64">
//                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//             </div>
//         );
//     }

//     if (error) {
//         return (
//             <div className="flex justify-center items-center h-64">
//                 <div className="text-red-600 text-lg">{error}</div>
//             </div>
//         );
//     }

//     console.log('Dashboard Data:', dashboardData);

//     return (
//         <div className="space-y-6 overflow-hidden">
//             {/* Deposit Modal */}
//             {showDepositModal && (
//                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//                     <div className="bg-white rounded-lg max-w-md w-full">
//                         <div className="p-6">
//                             <div className="flex justify-between items-center mb-4">
//                                 <h3 className="text-xl font-semibold text-gray-900">Make Deposit</h3>
//                                 <button
//                                     onClick={resetModals}
//                                     className="text-gray-400 hover:text-gray-600 text-2xl"
//                                 >
//                                     ×
//                                 </button>
//                             </div>

//                             {actionError && (
//                                 <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">
//                                     {actionError}
//                                 </div>
//                             )}

//                             {actionSuccess && (
//                                 <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm mb-4">
//                                     {actionSuccess}
//                                 </div>
//                             )}

//                             <form onSubmit={handleDeposit} className="space-y-4">
//                                 <div>
//                                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                                         Select Account *
//                                     </label>
//                                     <select
//                                         value={depositData.account}
//                                         onChange={(e) => setDepositData({ ...depositData, account: e.target.value })}
//                                         required
//                                         className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                                     >
//                                         <option value="">Choose account</option>
//                                         {dashboardData.accounts?.map((account) => (
//                                             <option key={account.id} value={account.account_number}>
//                                                 {account.account_number} - {account.account_type_display || account.account_type} (₦{parseFloat(account.balance || 0).toLocaleString()})
//                                             </option>
//                                         ))}
//                                     </select>
//                                 </div>

//                                 <div>
//                                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                                         Amount (₦) *
//                                     </label>
//                                     <input
//                                         type="number"
//                                         step="0.01"
//                                         min="0.01"
//                                         value={depositData.amount}
//                                         onChange={(e) => setDepositData({ ...depositData, amount: e.target.value })}
//                                         required
//                                         className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                                         placeholder="Enter amount"
//                                     />
//                                 </div>

//                                 <div>
//                                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                                         Description
//                                     </label>
//                                     <textarea
//                                         value={depositData.description}
//                                         onChange={(e) => setDepositData({ ...depositData, description: e.target.value })}
//                                         rows="3"
//                                         className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                                         placeholder="Optional description"
//                                     />
//                                 </div>

//                                 <div className="flex justify-end space-x-3 pt-4">
//                                     <button
//                                         type="button"
//                                         onClick={resetModals}
//                                         className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
//                                     >
//                                         Cancel
//                                     </button>
//                                     <button
//                                         type="submit"
//                                         disabled={actionLoading}
//                                         className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//                                     >
//                                         {actionLoading ? 'Processing...' : 'Deposit'}
//                                     </button>
//                                 </div>
//                             </form>
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {/* Transfer Modal */}
//             {showTransferModal && (
//                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//                     <div className="bg-white rounded-lg max-w-md w-full">
//                         <div className="p-6">
//                             <div className="flex justify-between items-center mb-4">
//                                 <h3 className="text-xl font-semibold text-gray-900">Transfer Money</h3>
//                                 <button
//                                     onClick={resetModals}
//                                     className="text-gray-400 hover:text-gray-600 text-2xl"
//                                 >
//                                     ×
//                                 </button>
//                             </div>

//                             {actionError && (
//                                 <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">
//                                     {actionError}
//                                 </div>
//                             )}

//                             {actionSuccess && (
//                                 <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm mb-4">
//                                     {actionSuccess}
//                                 </div>
//                             )}

//                             <form onSubmit={handleTransfer} className="space-y-4">
//                                 <div>
//                                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                                         From Account *
//                                     </label>
//                                     <select
//                                         value={transferData.from_account}
//                                         onChange={(e) => setTransferData({ ...transferData, from_account: e.target.value })}
//                                         required
//                                         className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                                     >
//                                         <option value="">Choose source account</option>
//                                         {dashboardData.accounts?.map((account) => (
//                                             <option key={account.id} value={account.account_number}>
//                                                 {account.account_number} - {account.account_type_display || account.account_type} (₦{parseFloat(account.balance || 0).toLocaleString()})
//                                             </option>
//                                         ))}
//                                     </select>
//                                 </div>

//                                 <div>
//                                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                                         To Account Number *
//                                     </label>
//                                     <input
//                                         type="text"
//                                         value={transferData.to_account}
//                                         onChange={(e) => setTransferData({ ...transferData, to_account: e.target.value })}
//                                         required
//                                         className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                                         placeholder="Enter recipient account number"
//                                     />
//                                 </div>

//                                 <div>
//                                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                                         Amount (₦) *
//                                     </label>
//                                     <input
//                                         type="number"
//                                         step="0.01"
//                                         min="0.01"
//                                         value={transferData.amount}
//                                         onChange={(e) => setTransferData({ ...transferData, amount: e.target.value })}
//                                         required
//                                         className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                                         placeholder="Enter amount"
//                                     />
//                                 </div>

//                                 <div>
//                                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                                         Description
//                                     </label>
//                                     <textarea
//                                         value={transferData.description}
//                                         onChange={(e) => setTransferData({ ...transferData, description: e.target.value })}
//                                         rows="3"
//                                         className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                                         placeholder="Optional description"
//                                     />
//                                 </div>

//                                 <div className="flex justify-end space-x-3 pt-4">
//                                     <button
//                                         type="button"
//                                         onClick={resetModals}
//                                         className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
//                                     >
//                                         Cancel
//                                     </button>
//                                     <button
//                                         type="submit"
//                                         disabled={actionLoading}
//                                         className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//                                     >
//                                         {actionLoading ? 'Processing...' : 'Transfer'}
//                                     </button>
//                                 </div>
//                             </form>
//                         </div>
//                     </div>
//                 </div>

                
//             )}

//             {/* Welcome Section */}
//             {/* <div className="bg-white rounded-xl shadow-sm p-6">
//                 <h1 className="text-2xl font-bold text-gray-800 mb-2">Welcome back, {user?.first_name || user?.username}! 👋</h1>
//                 <p className="text-gray-600">Here's your financial overview</p>
//             </div> */}

//             {/* Stats Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                 <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-6 shadow-lg">
//                     <div className="flex items-center">
//                         <div className="p-3 bg-blue-400 rounded-lg">
//                             <span className="text-2xl">💰</span>
//                         </div>
//                         <div className="ml-4">
//                             <p className="text-blue-100 text-sm">Total Balance</p>
//                             <p className="text-2xl font-bold">
//                                 ₦{(dashboardData.total_balance || 0).toLocaleString()}
//                             </p>
//                         </div>
//                     </div>
//                 </div>

//                 <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-6 shadow-lg">
//                     <div className="flex items-center">
//                         <div className="p-3 bg-green-400 rounded-lg">
//                             <span className="text-2xl">💳</span>
//                         </div>
//                         <div className="ml-4">
//                             <p className="text-green-100 text-sm">Active Accounts</p>
//                             <p className="text-2xl font-bold">
//                                 {dashboardData.accounts?.length || dashboardData.accounts_count || 0}
//                             </p>
//                         </div>
//                     </div>
//                 </div>

//                 <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl p-6 shadow-lg">
//                     <div className="flex items-center">
//                         <div className="p-3 bg-purple-400 rounded-lg">
//                             <span className="text-2xl">📊</span>
//                         </div>
//                         <div className="ml-4">
//                             <p className="text-purple-100 text-sm">Active Loans</p>
//                             <p className="text-2xl font-bold">
//                                 {dashboardData.loans_count || 0}
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                 {/* Accounts */}
//                 <div className="bg-white rounded-xl shadow-sm p-6">
//                     <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
//                         <span className="mr-2">💳</span>
//                         Your Accounts
//                     </h2>
//                     <div className="space-y-3 max-h-80 overflow-y-auto">
//                         {dashboardData.accounts?.map((account) => (
//                             <div key={account.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//                                 <div>
//                                     <p className="font-medium text-gray-800 capitalize">
//                                         {account.account_type_display || account.account_type}
//                                     </p>
//                                     <p className="text-sm text-gray-600">{account.account_number}</p>
//                                 </div>
//                                 <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-semibold">
//                                     ₦{parseFloat(account.balance || 0).toLocaleString()}
//                                 </span>
//                             </div>
//                         ))}
//                         {(!dashboardData.accounts || dashboardData.accounts.length === 0) && (
//                             <p className="text-gray-500 text-center py-4">No accounts found</p>
//                         )}
//                     </div>
//                 </div>

//                 {/* Recent Transactions */}
//                 <div className="bg-white rounded-xl shadow-sm p-6">
//                     <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
//                         <span className="mr-2">📊</span>
//                         Recent Transactions
//                     </h2>
//                     <div className="space-y-3 max-h-80 overflow-y-auto">
//                         {dashboardData.recent_transactions?.map((transaction) => (
//                             <div key={transaction.id} className="p-3 bg-gray-50 rounded-lg">
//                                 <div className="flex justify-between items-start">
//                                     <div>
//                                         <p className="font-medium text-gray-800 capitalize">
//                                             {transaction.transaction_type_display || transaction.transaction_type}
//                                         </p>
//                                         <p className="text-sm text-gray-600">{transaction.description || 'No description'}</p>
//                                         <p className="text-xs text-gray-500">
//                                             {new Date(transaction.created_at).toLocaleDateString()}
//                                         </p>
//                                     </div>
//                                     <div className="text-right">
//                                         <p className={`font-semibold ${transaction.transaction_type === 'deposit' ? 'text-green-600' : 'text-red-600'}`}>
//                                             {transaction.transaction_type === 'deposit' ? '+' : '-'}₦{parseFloat(transaction.amount || 0).toLocaleString()}
//                                         </p>
//                                         <p className="text-sm text-gray-500">Balance: ₦{parseFloat(transaction.balance_after || 0).toLocaleString()}</p>
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                         {(!dashboardData.recent_transactions || dashboardData.recent_transactions.length === 0) && (
//                             <p className="text-gray-500 text-center py-4">No recent transactions</p>
//                         )}
//                     </div>
//                 </div>
//             </div>

//             {/* Quick Actions */}
//             <div className="bg-white rounded-xl shadow-sm p-6">
//                 <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
//                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                     <button
//                         onClick={() => setShowDepositModal(true)}
//                         className="p-4 bg-blue-50 rounded-lg text-blue-700 hover:bg-blue-100 transition-colors duration-200"
//                     >
//                         <span className="text-2xl mb-2 block">📥</span>
//                         Deposit
//                     </button>
//                     <button
//                         onClick={() => setShowTransferModal(true)}
//                         className="p-4 bg-green-50 rounded-lg text-green-700 hover:bg-green-100 transition-colors duration-200"
//                     >
//                         <span className="text-2xl mb-2 block">📤</span>
//                         Transfer
//                     </button>
//                     <button className="p-4 bg-purple-50 rounded-lg text-purple-700 hover:bg-purple-100 transition-colors duration-200">
//                         <span className="text-2xl mb-2 block">💰</span>
//                         Apply Loan
//                     </button>
//                     <button className="p-4 bg-orange-50 rounded-lg text-orange-700 hover:bg-orange-100 transition-colors duration-200">
//                         <span className="text-2xl mb-2 block">📄</span>
//                         Statements
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default CustomerDashboard;


import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import './hideScrollbar.css';

const CustomerDashboard = () => {
    const [dashboardData, setDashboardData] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showDepositModal, setShowDepositModal] = useState(false);
    const [showWithdrawModal, setShowWithdrawModal] = useState(false);
    const [showTransferModal, setShowTransferModal] = useState(false);
    const [depositData, setDepositData] = useState({
        account: '',
        amount: '',
        description: ''
    });
    const [withdrawData, setWithdrawData] = useState({
        account: '',
        amount: '',
        description: ''
    });
    const [transferData, setTransferData] = useState({
        from_account: '',
        to_account: '',
        amount: '',
        description: ''
    });
    const [actionLoading, setActionLoading] = useState(false);
    const [actionError, setActionError] = useState('');
    const [actionSuccess, setActionSuccess] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const token = localStorage.getItem('token');
            console.log('Fetching dashboard data...');

            const response = await axios.get('http://localhost:8000/api/banking/dashboard/customer/', {
                headers: {
                    'Authorization': `Token ${token}`,
                },
            });

            console.log('Dashboard API Response:', response.data);

            if (response.data) {
                setDashboardData(response.data);
            }
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            console.error('Error response:', error.response);
            setError('Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    const handleDeposit = async (e) => {
        e.preventDefault();
        setActionLoading(true);
        setActionError('');
        setActionSuccess('');

        try {
            const token = localStorage.getItem('token');

            const depositPayload = {
                account_number: depositData.account,
                amount: parseFloat(depositData.amount),
                description: depositData.description || `Deposit to ${depositData.account}`
            };

            console.log('Sending deposit data:', depositPayload);

            const response = await axios.post(
                'http://localhost:8000/api/banking/transactions/deposit/',
                depositPayload,
                {
                    headers: {
                        'Authorization': `Token ${token}`,
                        'Content-Type': 'application/json',
                    },
                }
            );

            console.log('Deposit response:', response.data);
            setActionSuccess('Deposit successful!');

            setTimeout(() => {
                setShowDepositModal(false);
                setDepositData({ account: '', amount: '', description: '' });
                setActionSuccess('');
                fetchDashboardData();
            }, 2000);

        } catch (error) {
            console.error('Deposit error:', error);
            console.error('Error response:', error.response?.data);

            if (error.response?.data?.error) {
                setActionError(error.response.data.error);
            } else if (error.response?.data?.detail) {
                setActionError(error.response.data.detail);
            } else if (error.response?.data) {
                const errors = Object.values(error.response.data).flat();
                setActionError(errors.join(', '));
            } else {
                setActionError('Deposit failed. Please try again.');
            }
        } finally {
            setActionLoading(false);
        }
    };

    const handleWithdraw = async (e) => {
        e.preventDefault();
        setActionLoading(true);
        setActionError('');
        setActionSuccess('');

        try {
            const token = localStorage.getItem('token');

            const withdrawPayload = {
                account_number: withdrawData.account,
                amount: parseFloat(withdrawData.amount),
                description: withdrawData.description || `Withdrawal from ${withdrawData.account}`
            };

            console.log('Sending withdraw data:', withdrawPayload);

            const response = await axios.post(
                'http://localhost:8000/api/banking/transactions/withdraw/',
                withdrawPayload,
                {
                    headers: {
                        'Authorization': `Token ${token}`,
                        'Content-Type': 'application/json',
                    },
                }
            );

            console.log('Withdraw response:', response.data);
            setActionSuccess('Withdrawal successful!');

            setTimeout(() => {
                setShowWithdrawModal(false);
                setWithdrawData({ account: '', amount: '', description: '' });
                setActionSuccess('');
                fetchDashboardData();
            }, 2000);

        } catch (error) {
            console.error('Withdraw error:', error);
            console.error('Error response:', error.response?.data);

            if (error.response?.data?.error) {
                setActionError(error.response.data.error);
            } else if (error.response?.data?.detail) {
                setActionError(error.response.data.detail);
            } else if (error.response?.data) {
                const errors = Object.values(error.response.data).flat();
                setActionError(errors.join(', '));
            } else {
                setActionError('Withdrawal failed. Please try again.');
            }
        } finally {
            setActionLoading(false);
        }
    };

    const handleTransfer = async (e) => {
        e.preventDefault();
        setActionLoading(true);
        setActionError('');
        setActionSuccess('');

        try {
            const token = localStorage.getItem('token');
            const response = await axios.post(
                'http://localhost:8000/api/banking/transactions/transfer/',
                {
                    from_account: transferData.from_account,
                    to_account: transferData.to_account,
                    amount: parseFloat(transferData.amount),
                    description: transferData.description
                },
                {
                    headers: {
                        'Authorization': `Token ${token}`,
                    },
                }
            );

            console.log('Transfer response:', response.data);
            setActionSuccess('Transfer successful!');

            setTimeout(() => {
                setShowTransferModal(false);
                setTransferData({ from_account: '', to_account: '', amount: '', description: '' });
                setActionSuccess('');
                fetchDashboardData();
            }, 2000);

        } catch (error) {
            console.error('Transfer error:', error);
            setActionError(error.response?.data?.error || 'Transfer failed. Please try again.');
        } finally {
            setActionLoading(false);
        }
    };

    const resetModals = () => {
        setShowDepositModal(false);
        setShowWithdrawModal(false);
        setShowTransferModal(false);
        setDepositData({ account: '', amount: '', description: '' });
        setWithdrawData({ account: '', amount: '', description: '' });
        setTransferData({ from_account: '', to_account: '', amount: '', description: '' });
        setActionError('');
        setActionSuccess('');
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="text-red-600 text-lg">{error}</div>
            </div>
        );
    }

    return (
        <div className="space-y-6 overflow-hidden">
            {/* Deposit Modal */}
            {showDepositModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-md w-full">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-xl font-semibold text-gray-900">Make Deposit</h3>
                                <button
                                    onClick={resetModals}
                                    className="text-gray-400 hover:text-gray-600 text-2xl"
                                >
                                    ×
                                </button>
                            </div>

                            {actionError && (
                                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">
                                    {actionError}
                                </div>
                            )}

                            {actionSuccess && (
                                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm mb-4">
                                    {actionSuccess}
                                </div>
                            )}

                            <form onSubmit={handleDeposit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Select Account *
                                    </label>
                                    <select
                                        value={depositData.account}
                                        onChange={(e) => setDepositData({ ...depositData, account: e.target.value })}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Choose account</option>
                                        {dashboardData.accounts?.map((account) => (
                                            <option key={account.id} value={account.account_number}>
                                                {account.account_number} - {account.account_type_display || account.account_type} (₦{parseFloat(account.balance || 0).toLocaleString()})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Amount (₦) *
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0.01"
                                        value={depositData.amount}
                                        onChange={(e) => setDepositData({ ...depositData, amount: e.target.value })}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Enter amount"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Description
                                    </label>
                                    <textarea
                                        value={depositData.description}
                                        onChange={(e) => setDepositData({ ...depositData, description: e.target.value })}
                                        rows="3"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Optional description"
                                    />
                                </div>

                                <div className="flex justify-end space-x-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={resetModals}
                                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={actionLoading}
                                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        {actionLoading ? 'Processing...' : 'Deposit'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Withdraw Modal */}
            {showWithdrawModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-md w-full">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-xl font-semibold text-gray-900">Make Withdrawal</h3>
                                <button
                                    onClick={resetModals}
                                    className="text-gray-400 hover:text-gray-600 text-2xl"
                                >
                                    ×
                                </button>
                            </div>

                            {actionError && (
                                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">
                                    {actionError}
                                </div>
                            )}

                            {actionSuccess && (
                                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm mb-4">
                                    {actionSuccess}
                                </div>
                            )}

                            <form onSubmit={handleWithdraw} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Select Account *
                                    </label>
                                    <select
                                        value={withdrawData.account}
                                        onChange={(e) => setWithdrawData({ ...withdrawData, account: e.target.value })}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Choose account</option>
                                        {dashboardData.accounts?.map((account) => (
                                            <option key={account.id} value={account.account_number}>
                                                {account.account_number} - {account.account_type_display || account.account_type} (₦{parseFloat(account.balance || 0).toLocaleString()})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Amount (₦) *
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0.01"
                                        value={withdrawData.amount}
                                        onChange={(e) => setWithdrawData({ ...withdrawData, amount: e.target.value })}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Enter amount"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Description
                                    </label>
                                    <textarea
                                        value={withdrawData.description}
                                        onChange={(e) => setWithdrawData({ ...withdrawData, description: e.target.value })}
                                        rows="3"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Optional description"
                                    />
                                </div>

                                <div className="flex justify-end space-x-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={resetModals}
                                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={actionLoading}
                                        className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        {actionLoading ? 'Processing...' : 'Withdraw'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Transfer Modal */}
            {showTransferModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-md w-full">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-xl font-semibold text-gray-900">Transfer Money</h3>
                                <button
                                    onClick={resetModals}
                                    className="text-gray-400 hover:text-gray-600 text-2xl"
                                >
                                    ×
                                </button>
                            </div>

                            {actionError && (
                                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">
                                    {actionError}
                                </div>
                            )}

                            {actionSuccess && (
                                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm mb-4">
                                    {actionSuccess}
                                </div>
                            )}

                            <form onSubmit={handleTransfer} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        From Account *
                                    </label>
                                    <select
                                        value={transferData.from_account}
                                        onChange={(e) => setTransferData({ ...transferData, from_account: e.target.value })}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Choose source account</option>
                                        {dashboardData.accounts?.map((account) => (
                                            <option key={account.id} value={account.account_number}>
                                                {account.account_number} - {account.account_type_display || account.account_type} (₦{parseFloat(account.balance || 0).toLocaleString()})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        To Account Number *
                                    </label>
                                    <input
                                        type="text"
                                        value={transferData.to_account}
                                        onChange={(e) => setTransferData({ ...transferData, to_account: e.target.value })}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Enter recipient account number"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Amount (₦) *
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0.01"
                                        value={transferData.amount}
                                        onChange={(e) => setTransferData({ ...transferData, amount: e.target.value })}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Enter amount"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Description
                                    </label>
                                    <textarea
                                        value={transferData.description}
                                        onChange={(e) => setTransferData({ ...transferData, description: e.target.value })}
                                        rows="3"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Optional description"
                                    />
                                </div>

                                <div className="flex justify-end space-x-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={resetModals}
                                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={actionLoading}
                                        className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        {actionLoading ? 'Processing...' : 'Transfer'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-6 shadow-lg">
                    <div className="flex items-center">
                        <div className="p-3 bg-blue-400 rounded-lg">
                            <span className="text-2xl">💰</span>
                        </div>
                        <div className="ml-4">
                            <p className="text-blue-100 text-sm">Total Balance</p>
                            <p className="text-2xl font-bold">
                                ₦{(dashboardData.total_balance || 0).toLocaleString()}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-6 shadow-lg">
                    <div className="flex items-center">
                        <div className="p-3 bg-green-400 rounded-lg">
                            <span className="text-2xl">💳</span>
                        </div>
                        <div className="ml-4">
                            <p className="text-green-100 text-sm">Active Accounts</p>
                            <p className="text-2xl font-bold">
                                {dashboardData.accounts?.length || dashboardData.accounts_count || 0}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl p-6 shadow-lg">
                    <div className="flex items-center">
                        <div className="p-3 bg-purple-400 rounded-lg">
                            <span className="text-2xl">📊</span>
                        </div>
                        <div className="ml-4">
                            <p className="text-purple-100 text-sm">Active Loans</p>
                            <p className="text-2xl font-bold">
                                {dashboardData.loans_count || 0}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Accounts */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <span className="mr-2">💳</span>
                        Your Accounts
                    </h2>
                    <div className="space-y-3 max-h-80 overflow-y-auto">
                        {dashboardData.accounts?.map((account) => (
                            <div key={account.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <p className="font-medium text-gray-800 capitalize">
                                        {account.account_type_display || account.account_type}
                                    </p>
                                    <p className="text-sm text-gray-600">{account.account_number}</p>
                                </div>
                                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-semibold">
                                    ₦{parseFloat(account.balance || 0).toLocaleString()}
                                </span>
                            </div>
                        ))}
                        {(!dashboardData.accounts || dashboardData.accounts.length === 0) && (
                            <p className="text-gray-500 text-center py-4">No accounts found</p>
                        )}
                    </div>
                </div>

                {/* Recent Transactions */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <span className="mr-2">📊</span>
                        Recent Transactions
                    </h2>
                    <div className="space-y-3 max-h-80 overflow-y-auto">
                        {dashboardData.recent_transactions?.map((transaction) => (
                            <div key={transaction.id} className="p-3 bg-gray-50 rounded-lg">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-medium text-gray-800 capitalize">
                                            {transaction.transaction_type_display || transaction.transaction_type}
                                        </p>
                                        <p className="text-sm text-gray-600">{transaction.description || 'No description'}</p>
                                        <p className="text-xs text-gray-500">
                                            {new Date(transaction.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className={`font-semibold ${transaction.transaction_type === 'deposit' ? 'text-green-600' : 'text-red-600'}`}>
                                            {transaction.transaction_type === 'deposit' ? '+' : '-'}₦{parseFloat(transaction.amount || 0).toLocaleString()}
                                        </p>
                                        <p className="text-sm text-gray-500">Balance: ₦{parseFloat(transaction.balance_after || 0).toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {(!dashboardData.recent_transactions || dashboardData.recent_transactions.length === 0) && (
                            <p className="text-gray-500 text-center py-4">No recent transactions</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <button
                        onClick={() => setShowDepositModal(true)}
                        className="p-4 bg-blue-50 rounded-lg text-blue-700 hover:bg-blue-100 transition-colors duration-200"
                    >
                        <span className="text-2xl mb-2 block">📥</span>
                        Deposit
                    </button>
                    <button
                        onClick={() => setShowWithdrawModal(true)}
                        className="p-4 bg-red-50 rounded-lg text-red-700 hover:bg-red-100 transition-colors duration-200"
                    >
                        <span className="text-2xl mb-2 block">📤</span>
                        Withdraw
                    </button>
                    <button
                        onClick={() => setShowTransferModal(true)}
                        className="p-4 bg-green-50 rounded-lg text-green-700 hover:bg-green-100 transition-colors duration-200"
                    >
                        <span className="text-2xl mb-2 block">🔄</span>
                        Transfer
                    </button>
                    <button className="p-4 bg-purple-50 rounded-lg text-purple-700 hover:bg-purple-100 transition-colors duration-200">
                        <span className="text-2xl mb-2 block">💰</span>
                        Apply Loan
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CustomerDashboard;
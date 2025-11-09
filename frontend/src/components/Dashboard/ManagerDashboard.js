import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import './hideScrollbar.css';

const ManagerDashboard = () => {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [searchAccount, setSearchAccount] = useState('');
    const [accountDetails, setAccountDetails] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [searchLoading, setSearchLoading] = useState(false);
    const [showCreateAccountModal, setShowCreateAccountModal] = useState(false);
    const [showCustomerManagementModal, setShowCustomerManagementModal] = useState(false);
    const [customers, setCustomers] = useState([]);
    const [customerLoading, setCustomerLoading] = useState(false);
    const [createAccountLoading, setCreateAccountLoading] = useState(false);
    const [createAccountData, setCreateAccountData] = useState({
        customer_id: '',
        account_type: 'savings',
        initial_deposit: ''
    });
    const [customerAccounts, setCustomerAccounts] = useState({});

    useEffect(() => {
        fetchDashboardData();
    }, []);

    // Clear success message after 5 seconds
    useEffect(() => {
        if (successMessage) {
            const timer = setTimeout(() => {
                setSuccessMessage('');
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [successMessage]);

    const fetchDashboardData = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:8000/api/banking/dashboard/manager/', {
                headers: {
                    'Authorization': `Token ${token}`
                }
            });
            setDashboardData(response.data);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            setError('Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    const fetchCustomers = async () => {
        setCustomerLoading(true);
        setError('');
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:8000/api/banking/customers/', {
                headers: {
                    'Authorization': `Token ${token}`
                }
            });
            console.log('Customers data:', response.data);

            let customersData = [];
            if (Array.isArray(response.data)) {
                customersData = response.data;
            } else if (response.data.customers) {
                customersData = response.data.customers;
            } else if (response.data.results) {
                customersData = response.data.results;
            } else {
                customersData = [];
            }

            setCustomers(customersData);

            // Fetch account counts for each customer
            await fetchCustomerAccountCounts(customersData);
        } catch (error) {
            console.error('Error fetching customers:', error);
            const errorMessage = error.response?.data?.message || error.response?.data?.error || 'Failed to load customers';
            setError(errorMessage);
            setCustomers([]);
        } finally {
            setCustomerLoading(false);
        }
    };

    const fetchCustomerAccountCounts = async (customersData) => {
        try {
            const token = localStorage.getItem('token');
            const accountCounts = {};

            for (const customer of customersData) {
                try {
                    const response = await axios.get(`http://localhost:8000/api/banking/customers/${customer.id}/accounts/`, {
                        headers: {
                            'Authorization': `Token ${token}`
                        }
                    });

                    const accounts = Array.isArray(response.data) ? response.data :
                        response.data.accounts || response.data.results || [];
                    accountCounts[customer.id] = accounts.length;
                } catch (error) {
                    console.error(`Error fetching accounts for customer ${customer.id}:`, error);
                    accountCounts[customer.id] = 0;
                }
            }

            setCustomerAccounts(accountCounts);
        } catch (error) {
            console.error('Error fetching customer account counts:', error);
        }
    };

    const handleSearchAccount = async () => {
        if (!searchAccount.trim()) {
            setError('Please enter an account number');
            return;
        }

        setSearchLoading(true);
        setError('');
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get(`http://localhost:8000/api/banking/accounts/search/`, {
                headers: {
                    'Authorization': `Token ${token}`
                },
                params: {
                    account_number: searchAccount
                }
            });

            setAccountDetails(response.data);
            setShowModal(true);
        } catch (error) {
            console.error('Error fetching account details:', error);
            if (error.response?.status === 404) {
                setError('Account not found');
            } else {
                setError(error.response?.data?.error || 'Failed to search account');
            }
        } finally {
            setSearchLoading(false);
        }
    };

    const handleCreateAccount = async (e) => {
        e.preventDefault();

        // Validation
        if (!createAccountData.customer_id) {
            setError('Please select a customer');
            return;
        }

        // Check if customer already has 2 or more accounts
        const customerId = createAccountData.customer_id;
        const currentAccountCount = customerAccounts[customerId] || 0;

        if (currentAccountCount >= 2) {
            setError('This customer already has the maximum allowed number of accounts (2).');
            return;
        }

        if (createAccountData.initial_deposit && parseFloat(createAccountData.initial_deposit) < 0) {
            setError('Initial deposit cannot be negative');
            return;
        }

        setCreateAccountLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            const payload = {
                customer_id: createAccountData.customer_id,
                account_type: createAccountData.account_type,
                ...(createAccountData.initial_deposit && {
                    initial_deposit: parseFloat(createAccountData.initial_deposit)
                })
            };

            const response = await axios.post(
                'http://localhost:8000/api/banking/accounts/create/',
                payload,
                {
                    headers: {
                        'Authorization': `Token ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            // SUCCESS - Show success message
            setSuccessMessage('Account created successfully!');
            setShowCreateAccountModal(false);
            setCreateAccountData({
                customer_id: '',
                account_type: 'savings',
                initial_deposit: ''
            });

            // Update account count for this customer
            setCustomerAccounts(prev => ({
                ...prev,
                [customerId]: (prev[customerId] || 0) + 1
            }));

            fetchDashboardData(); // Refresh dashboard

        } catch (error) {
            console.error('Error creating account:', error);
            const errorMessage = error.response?.data?.error ||
                error.response?.data?.message ||
                'Failed to create account. Please try again.';
            setError(errorMessage);
        } finally {
            setCreateAccountLoading(false);
        }
    };

    const handleToggleCustomerStatus = async (customerId, currentStatus) => {
        if (!window.confirm(`Are you sure you want to ${currentStatus ? 'disable' : 'enable'} this customer?`)) {
            return;
        }

        try {
            const token = localStorage.getItem('token');

            // Try multiple endpoint variations
            let result;
            try {
                // Try PATCH first
                result = await axios.patch(
                    `http://localhost:8000/api/banking/customers/${customerId}/status/`,
                    { is_active: !currentStatus },
                    {
                        headers: {
                            'Authorization': `Token ${token}`,
                            'Content-Type': 'application/json'
                        }
                    }
                );
            } catch (patchError) {
                // If PATCH fails, try POST
                try {
                    result = await axios.post(
                        `http://localhost:8000/api/banking/customers/${customerId}/toggle-status/`,
                        { is_active: !currentStatus },
                        {
                            headers: {
                                'Authorization': `Token ${token}`,
                                'Content-Type': 'application/json'
                            }
                        }
                    );
                } catch (postError) {
                    // If POST fails, try PUT
                    result = await axios.put(
                        `http://localhost:8000/api/banking/customers/${customerId}/`,
                        { is_active: !currentStatus },
                        {
                            headers: {
                                'Authorization': `Token ${token}`,
                                'Content-Type': 'application/json'
                            }
                        }
                    );
                }
            }

            // SUCCESS - Show success message
            setSuccessMessage(`Customer ${!currentStatus ? 'activated' : 'deactivated'} successfully!`);

            // Update local state immediately for better UX
            setCustomers(prevCustomers =>
                prevCustomers.map(customer =>
                    customer.id === customerId
                        ? { ...customer, is_active: !currentStatus }
                        : customer
                )
            );

            fetchDashboardData(); // Refresh dashboard stats

        } catch (error) {
            console.error('Error toggling customer status:', error);
            const errorMessage = error.response?.data?.error ||
                error.response?.data?.message ||
                'Failed to update customer status. Please check the API endpoint.';
            setError(errorMessage);

            // Show detailed error in alert for debugging
            alert(`Error: ${errorMessage}\n\nPlease check if the API endpoint exists and the user has proper permissions.`);
        }
    };

    const closeModal = () => {
        setShowModal(false);
        setAccountDetails(null);
        setSearchAccount('');
    };

    const openCreateAccountModal = () => {
        setShowCreateAccountModal(true);
        setError('');
        setCreateAccountData({
            customer_id: '',
            account_type: 'savings',
            initial_deposit: ''
        });
        fetchCustomers();
    };

    const openCustomerManagementModal = () => {
        setShowCustomerManagementModal(true);
        setError('');
        fetchCustomers();
    };

    const getCustomerAccountCount = (customerId) => {
        return customerAccounts[customerId] || 0;
    };

    const canCreateAccount = (customerId) => {
        return getCustomerAccountCount(customerId) < 2;
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center overflow-hidden">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (error && !dashboardData) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center overflow-hidden">
                <div className="text-red-600 text-xl">{error}</div>
            </div>
        );
    }

    const stats = dashboardData?.stats || {};

    return (
        <div className="min-h-screen bg-gray-50 overflow-hidden no-scrollbar">
            {/* Success Message Banner */}
            {successMessage && (
                <div className="bg-green-50 border-l-4 border-green-400 p-4 mb-4">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <p className="text-sm text-green-700">
                                {successMessage}
                            </p>
                        </div>
                        <div className="ml-auto pl-3">
                            <button
                                onClick={() => setSuccessMessage('')}
                                className="text-green-500 hover:text-green-700"
                            >
                                ×
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Error Message Banner */}
            {error && (
                <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-4">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <p className="text-sm text-red-700">
                                {error}
                            </p>
                        </div>
                        <div className="ml-auto pl-3">
                            <button
                                onClick={() => setError('')}
                                className="text-red-500 hover:text-red-700"
                            >
                                ×
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Account Details Modal */}
            {showModal && accountDetails && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto no-scrollbar">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-2xl font-bold text-gray-900">Account Details</h3>
                                <button
                                    onClick={closeModal}
                                    className="text-gray-500 hover:text-gray-700 text-2xl"
                                >
                                    ×
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-medium text-gray-600">Account Number</label>
                                        <p className="text-lg font-semibold">{accountDetails.account_number}</p>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-600">Account Type</label>
                                        <p className="text-lg font-semibold">{accountDetails.account_type_display || accountDetails.account_type}</p>
                                    </div>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-gray-600">Account Holder</label>
                                    <p className="text-lg font-semibold">
                                        {accountDetails.user?.first_name || accountDetails.first_name || 'N/A'} {accountDetails.user?.last_name || accountDetails.last_name || ''}
                                    </p>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-gray-600">Email</label>
                                    <p className="text-lg font-semibold">{accountDetails.user?.email || accountDetails.email || 'N/A'}</p>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-gray-600">Current Balance</label>
                                    <p className="text-2xl font-bold text-green-600">
                                        ₦{parseFloat(accountDetails.balance || 0).toLocaleString()}
                                    </p>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-gray-600">Account Status</label>
                                    <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${accountDetails.is_active
                                        ? 'bg-green-100 text-green-800'
                                        : 'bg-red-100 text-red-800'
                                        }`}>
                                        {accountDetails.is_active ? 'Active' : 'Inactive'}
                                    </span>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-gray-600">Created Date</label>
                                    <p className="text-sm text-gray-700">
                                        {new Date(accountDetails.created_at).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end">
                                <button
                                    onClick={closeModal}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Create Account Modal */}
            {showCreateAccountModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-md w-full">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-2xl font-bold text-gray-900">Create New Account</h3>
                                <button
                                    onClick={() => setShowCreateAccountModal(false)}
                                    className="text-gray-500 hover:text-gray-700 text-2xl"
                                >
                                    ×
                                </button>
                            </div>

                            <form onSubmit={handleCreateAccount} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Select Customer *
                                    </label>
                                    <select
                                        value={createAccountData.customer_id}
                                        onChange={(e) => setCreateAccountData({ ...createAccountData, customer_id: e.target.value })}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Choose a customer</option>
                                        {customers.map(customer => {
                                            const accountCount = getCustomerAccountCount(customer.id);
                                            const canCreate = canCreateAccount(customer.id);
                                            return (
                                                <option
                                                    key={customer.id}
                                                    value={customer.id}
                                                    disabled={!canCreate}
                                                >
                                                    {customer.first_name} {customer.last_name} - {customer.email}
                                                    {accountCount > 0 && ` (${accountCount}/2 accounts)`}
                                                    {!canCreate && ' - MAX ACCOUNTS REACHED'}
                                                </option>
                                            );
                                        })}
                                    </select>
                                    {customers.length === 0 && !customerLoading && (
                                        <p className="text-sm text-red-600 mt-1">No customers available</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Account Type *
                                    </label>
                                    <select
                                        value={createAccountData.account_type}
                                        onChange={(e) => setCreateAccountData({ ...createAccountData, account_type: e.target.value })}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="savings">Savings Account</option>
                                        <option value="current">Current Account</option>
                                        <option value="fixed_deposit">Fixed Deposit</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Initial Deposit (₦)
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={createAccountData.initial_deposit}
                                        onChange={(e) => setCreateAccountData({ ...createAccountData, initial_deposit: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Enter initial deposit amount"
                                    />
                                </div>

                                {createAccountData.customer_id && (
                                    <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded-lg text-sm">
                                        <strong>Account Limit:</strong> This customer currently has {getCustomerAccountCount(createAccountData.customer_id)} out of 2 maximum accounts.
                                        {getCustomerAccountCount(createAccountData.customer_id) >= 2 && (
                                            <span className="block text-red-600 font-semibold mt-1">
                                                Cannot create more accounts for this customer.
                                            </span>
                                        )}
                                    </div>
                                )}

                                {error && (
                                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                                        {error}
                                    </div>
                                )}

                                <div className="flex justify-end space-x-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setShowCreateAccountModal(false)}
                                        className="px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={createAccountLoading || customers.length === 0 || !canCreateAccount(createAccountData.customer_id)}
                                        className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
                                    >
                                        {createAccountLoading ? 'Creating...' : 'Create Account'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Customer Management Modal */}
            {showCustomerManagementModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-2xl font-bold text-gray-900">Customer Management</h3>
                                <button
                                    onClick={() => setShowCustomerManagementModal(false)}
                                    className="text-gray-500 hover:text-gray-700 text-2xl"
                                >
                                    ×
                                </button>
                            </div>

                            {customerLoading ? (
                                <div className="flex justify-center py-8">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                                </div>
                            ) : customers.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Accounts</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {customers.map(customer => (
                                                <tr key={customer.id}>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        {customer.id}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                        {customer.first_name} {customer.last_name}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        {customer.email}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCustomerAccountCount(customer.id) >= 2
                                                                ? 'bg-red-100 text-red-800'
                                                                : 'bg-green-100 text-green-800'
                                                            }`}>
                                                            {getCustomerAccountCount(customer.id)}/2
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${customer.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                            {customer.is_active ? 'Active' : 'Inactive'}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                        <button
                                                            onClick={() => handleToggleCustomerStatus(customer.id, customer.is_active)}
                                                            className={`px-4 py-2 rounded text-sm font-medium ${customer.is_active
                                                                ? 'bg-red-600 text-white hover:bg-red-700'
                                                                : 'bg-green-600 text-white hover:bg-green-700'
                                                                }`}
                                                        >
                                                            {customer.is_active ? 'Disable' : 'Enable'}
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="text-center py-8 text-gray-500">
                                    No customers found. Please check if the API endpoint is correct.
                                </div>
                            )}

                            {error && (
                                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mt-4">
                                    {error}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Rest of your dashboard JSX */}
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8 overflow-hidden no-scrollbar">
                {/* Header with Actions */}
                <div className="px-4 pb-6">
                    <div className="bg-white p-6 rounded-lg shadow">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold text-gray-900">Manager Dashboard</h2>
                            <div className="flex space-x-3">
                                <button
                                    onClick={openCustomerManagementModal}
                                    className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                                >
                                    Manage Customers
                                </button>
                                <button
                                    onClick={openCreateAccountModal}
                                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                                >
                                    Create Account
                                </button>
                            </div>
                        </div>

                        {/* Search Section */}
                        <div className="flex space-x-4">
                            <input
                                type="text"
                                maxLength='10'
                                value={searchAccount}
                                onChange={(e) => setSearchAccount(e.target.value)}
                                placeholder="Enter account number"
                                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                onKeyPress={(e) => e.key === 'Enter' && handleSearchAccount()}
                            />
                            <button
                                onClick={handleSearchAccount}
                                disabled={searchLoading || !searchAccount.trim()}
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                            >
                                {searchLoading ? 'Searching...' : 'Search'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="px-4 pb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-lg font-semibold text-gray-900">Total Customers</h3>
                        <p className="text-3xl font-bold text-blue-600 mt-2">{stats.total_customers || 0}</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-lg font-semibold text-gray-900">Total Accounts</h3>
                        <p className="text-3xl font-bold text-green-600 mt-2">{stats.total_accounts || 0}</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-lg font-semibold text-gray-900">Total Balance</h3>
                        <p className="text-3xl font-bold text-purple-600 mt-2">
                            ₦{parseFloat(stats.total_balance || 0).toLocaleString()}
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-lg font-semibold text-gray-900">Pending Approvals</h3>
                        <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.pending_approvals || 0}</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-lg font-semibold text-gray-900">Pending Documents</h3>
                        <p className="text-3xl font-bold text-red-600 mt-2">{stats.pending_documents || 0}</p>
                    </div>
                </div>

                <div className="px-4 grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white rounded-lg shadow">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-900">Recent Transactions</h2>
                        </div>
                        <div className="overflow-x-auto no-scrollbar">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {dashboardData?.recent_transactions?.map(transaction => (
                                        <tr key={transaction.id}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {transaction.transaction_type_display}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                ₦{parseFloat(transaction.amount).toLocaleString()}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${transaction.is_approved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                    {transaction.is_approved ? 'Approved' : 'Pending'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-900">Recent Accounts</h2>
                        </div>
                        <div className="overflow-x-auto no-scrollbar">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Account</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Balance</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {dashboardData?.recent_accounts?.map(account => (
                                        <tr key={account.id}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {account.account_number}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {account.account_type_display}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                ₦{parseFloat(account.balance).toLocaleString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ManagerDashboard;
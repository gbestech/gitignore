import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ user, sidebarOpen, setSidebarOpen }) => {
    const location = useLocation();

    // Navigation items for different roles
    const customerNavigation = [
        { name: 'Dashboard', href: '/customer/dashboard', icon: '🏠' },
        { name: 'Accounts', href: '/customer/accounts', icon: '💳' },
        { name: 'Transfer', href: '/customer/transfer', icon: '🔄' },
        { name: 'Pay Bills', href: '/customer/bills', icon: '🧾' },
        { name: 'Transactions', href: '/customer/transactions', icon: '📊' },
        { name: 'Loans', href: '/customer/loans', icon: '💰' },
        { name: 'Cards', href: '/customer/cards', icon: '💎' },
        { name: 'Profile', href: '/customer/profile', icon: '👤' },
        { name: 'Support', href: '/customer/support', icon: '🛟' },
    ];

    const tellerNavigation = [
        { name: 'Dashboard', href: '/teller/dashboard', icon: '🏠' },
        { name: 'Customer Search', href: '/teller/customers', icon: '🔍' },
        { name: 'Deposits', href: '/teller/deposits', icon: '📥' },
        { name: 'Withdrawals', href: '/teller/withdrawals', icon: '📤' },
        { name: 'Transfers', href: '/teller/transfers', icon: '🔄' },
        { name: 'Account Management', href: '/teller/accounts', icon: '💳' },
        { name: 'Loan Applications', href: '/teller/loans', icon: '💰' },
        { name: 'Daily Report', href: '/teller/report', icon: '📈' },
    ];

    const managerNavigation = [
        { name: 'Dashboard', href: '/manager/dashboard', icon: '🏠' },
        { name: 'Customer Management', href: '/manager/customers', icon: '👥' },
        { name: 'Account Overview', href: '/manager/accounts', icon: '💳' },
        { name: 'Loan Management', href: '/manager/loans', icon: '💰' },
        { name: 'Staff Management', href: '/manager/staff', icon: '👨‍💼' },
        { name: 'Financial Reports', href: '/manager/reports', icon: '📊' },
        // { name: 'Audit Logs', href: '/manager/audit', icon: '📋' },
        { name: 'System Settings', href: '/manager/settings', icon: '⚙️' },
        { name: 'Branch Performance', href: '/manager/performance', icon: '📈' },
    ];

    // Get navigation based on user role
    const getNavigation = () => {
        if (!user?.role) return customerNavigation;

        switch (user.role) {
            case 'teller':
                return tellerNavigation;
            case 'manager':
                return managerNavigation;
            default:
                return customerNavigation;
        }
    };

    // Get role display name
    const getRoleDisplay = () => {
        if (!user?.role) return 'Customer';
        return user.role.charAt(0).toUpperCase() + user.role.slice(1);
    };

    const navigation = getNavigation();

    return (
        <>
            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-blue-900 to-purple-900 transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:inset-0
      `}>
                {/* Logo Section */}
                <div className="flex items-center justify-between h-16 bg-blue-800 px-4">
                    <div className="flex items-center">
                        <div className="text-white text-2xl font-bold">🏦</div>
                        <span className="ml-3 text-white text-xl font-semibold">AlaBuz</span>
                    </div>

                    {/* Close button for mobile */}
                    <button
                        className="lg:hidden text-white hover:text-blue-200"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* User Profile Section */}
                <div className="px-4 py-4 border-b border-blue-700">
                    <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                            <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                                {user?.username?.charAt(0).toUpperCase() || 'U'}
                            </div>
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-white truncate">
                                {user?.first_name && user?.last_name
                                    ? `${user.first_name} ${user.last_name}`
                                    : user?.username || 'User'
                                }
                            </p>
                            <p className="text-xs text-blue-200 capitalize truncate">
                                {getRoleDisplay()}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Navigation Section */}
                <nav className="mt-6 px-4">
                    <div className="space-y-1">
                        {navigation.map((item) => {
                            const isActive = location.pathname === item.href;
                            return (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${isActive
                                            ? 'bg-white text-blue-700 shadow-lg transform scale-105'
                                            : 'text-blue-100 hover:bg-blue-700 hover:text-white hover:shadow-md hover:translate-x-1'
                                        }`}
                                    onClick={() => setSidebarOpen(false)}
                                >
                                    <span className={`text-lg mr-3 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'
                                        }`}>
                                        {item.icon}
                                    </span>
                                    <span className="flex-1">{item.name}</span>

                                    {/* Active indicator */}
                                    {isActive && (
                                        <div className="w-2 h-2 bg-blue-500 rounded-full ml-2"></div>
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </nav>

                {/* Quick Actions Section */}
                <div className="mt-8 px-4">
                    <div className="bg-blue-800/50 rounded-xl p-4">
                        <h3 className="text-xs font-semibold text-blue-200 uppercase tracking-wider mb-3">
                            Quick Actions
                        </h3>
                        <div className="space-y-2">
                            {user?.role === 'customer' && (
                                <>
                                    <button className="w-full text-left px-3 py-2 text-sm text-blue-100 hover:bg-blue-700 rounded-lg transition-colors duration-200 flex items-center">
                                        <span className="mr-2">📥</span>
                                        Quick Deposit
                                    </button>
                                    <button className="w-full text-left px-3 py-2 text-sm text-blue-100 hover:bg-blue-700 rounded-lg transition-colors duration-200 flex items-center">
                                        <span className="mr-2">🔄</span>
                                        Send Money
                                    </button>
                                </>
                            )}
                            {user?.role === 'teller' && (
                                <>
                                    <button className="w-full text-left px-3 py-2 text-sm text-blue-100 hover:bg-blue-700 rounded-lg transition-colors duration-200 flex items-center">
                                        <span className="mr-2">👥</span>
                                        New Customer
                                    </button>
                                    <button className="w-full text-left px-3 py-2 text-sm text-blue-100 hover:bg-blue-700 rounded-lg transition-colors duration-200 flex items-center">
                                        <span className="mr-2">💳</span>
                                        Open Account
                                    </button>
                                </>
                            )}
                            {user?.role === 'manager' && (
                                <>
                                    <button className="w-full text-left px-3 py-2 text-sm text-blue-100 hover:bg-blue-700 rounded-lg transition-colors duration-200 flex items-center">
                                        <span className="mr-2">📊</span>
                                        Generate Report
                                    </button>
                                    <button className="w-full text-left px-3 py-2 text-sm text-blue-100 hover:bg-blue-700 rounded-lg transition-colors duration-200 flex items-center">
                                        <span className="mr-2">👨‍💼</span>
                                        Staff Review
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer Section */}
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-700 bg-blue-800/50">
                    <div className="text-center">
                        <p className="text-xs text-blue-300">
                            SecureBank v1.0
                        </p>
                        <p className="text-xs text-blue-400 mt-1">
                            Your Trusted Banking Partner
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
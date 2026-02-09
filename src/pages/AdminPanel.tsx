import React from 'react';
import { Link } from 'react-router-dom';

const AdminPanel: React.FC = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <header className="bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-medical-blue">Admin Panel</h1>
                        <Link to="/dashboard" className="btn-secondary">
                            Back to Dashboard
                        </Link>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="glass-card p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">User Management</h2>
                        <p className="text-sm text-gray-600">Create, update, or deactivate user accounts.</p>
                    </div>

                    <div className="glass-card p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">System Analytics</h2>
                        <p className="text-sm text-gray-600">View system-wide statistics and usage metrics.</p>
                    </div>

                    <div className="glass-card p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">Rule Configuration</h2>
                        <p className="text-sm text-gray-600">Upload and manage clinical guidelines and rules.</p>
                    </div>

                    <div className="glass-card p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">Audit Export</h2>
                        <p className="text-sm text-gray-600">Export audit logs for compliance review.</p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminPanel;

import React from 'react';
import { Link } from 'react-router-dom';

const AuditLog: React.FC = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <header className="bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-medical-blue">Audit Logs</h1>
                        <Link to="/dashboard" className="btn-secondary">
                            Back to Dashboard
                        </Link>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="glass-card p-8">
                    <p className="text-gray-600">Audit log viewer for compliance and accountability.</p>
                    <p className="text-sm text-gray-500 mt-4">
                        This page will display all system actions with timestamps, users, and data snapshots.
                    </p>
                </div>
            </main>
        </div>
    );
};

export default AuditLog;

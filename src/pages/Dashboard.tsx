import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Encounter } from '../types';

const Dashboard: React.FC = () => {
    const [encounters, setEncounters] = useState<Encounter[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEncounters();
    }, []);

    const fetchEncounters = async () => {
        try {
            const { data, error } = await supabase
                .from('encounters')
                .select('*')
                .order('created_at', { ascending: false })
                .limit(10);

            if (error) throw error;
            setEncounters(data || []);
        } catch (error) {
            console.error('Error fetching encounters:', error);
        } finally {
            setLoading(false);
        }
    };

    const getRoleColor = () => {
        return 'from-purple-500 to-indigo-600';
    };



    return (
        <div className="min-h-screen">
            {/* Header with gradient */}
            <header className="bg-white border-b border-gray-200 shadow-lg relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-r ${getRoleColor()} opacity-5`}></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10">
                    <div className="flex justify-between items-center">
                        <div className="animate-fadeIn">
                            <div className="flex items-center gap-4 mb-2">
                                <div className={`w-10 h-10 bg-gradient-to-br ${getRoleColor()} rounded-xl shadow-glow flex items-center justify-center`}>
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gradient">CDSS Dashboard</h1>
                                    <p className="text-sm text-gray-600 mt-1">
                                        Clinical Decision Support System
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-3 animate-slideUp">
                            <Link to="/admin" className="btn-secondary flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                Admin
                            </Link>
                            <Link to="/audit" className="btn-secondary flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Audit Logs
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Quick Actions */}
                <div className="mb-10 animate-slideUp">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                        <div className="w-8 h-1 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full"></div>
                        Quick Actions
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link
                            to="/encounter/new"
                            className="stat-card group cursor-pointer"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">New Encounter</h3>
                                    <p className="text-sm text-gray-600">Start patient assessment</p>
                                </div>
                            </div>
                            <div className="mt-4 flex items-center text-sm text-purple-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                                Get Started
                                <svg className="w-3 h-3 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </Link>

                        <div className="stat-card">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-glow">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">{encounters.length}</h3>
                                    <p className="text-sm text-gray-600">Total Encounters</p>
                                </div>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-glow">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">HIPAA</h3>
                                    <p className="text-sm text-gray-600">Compliant System</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Encounters */}
                <div className="animate-slideUp" style={{ animationDelay: '0.1s' }}>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                        <div className="w-8 h-1 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full"></div>
                        Recent Encounters
                    </h2>
                    {loading ? (
                        <div className="glass-card p-12 text-center">
                            <div className="spinner mx-auto mb-4"></div>
                            <p className="text-gray-600 font-medium">Loading encounters...</p>
                        </div>
                    ) : encounters.length === 0 ? (
                        <div className="glass-card p-12 text-center">
                            <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <p className="text-gray-600 font-medium mb-2">No encounters found</p>
                            <p className="text-sm text-gray-500">Create your first encounter to get started.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {encounters.map((encounter, index) => (
                                <Link
                                    key={encounter.id}
                                    to={`/encounter/${encounter.id}`}
                                    className="glass-card p-4 block group animate-slideUp"
                                    style={{ animationDelay: `${index * 0.05}s` }}
                                >
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1 flex items-start gap-4">
                                            <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                </svg>
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-bold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">
                                                    {encounter.chief_complaint || 'No chief complaint'}
                                                </h3>
                                                <p className="text-sm text-gray-600 flex items-center gap-2">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    {new Date(encounter.created_at).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span
                                                className={`px-4 py-2 rounded-full text-xs font-bold ${encounter.status === 'finalized'
                                                    ? 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800'
                                                    : 'bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-800'
                                                    }`}
                                            >
                                                {encounter.status === 'finalized' ? '✓ Finalized' : '○ Draft'}
                                            </span>
                                            <svg className="w-3.5 h-3.5 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>

                {/* Clinical Disclaimer */}
                <div className="mt-10 p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-500 rounded-r-xl animate-slideUp" style={{ animationDelay: '0.2s' }}>
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="font-bold text-blue-900 mb-2">Clinical Safety Notice</h3>
                            <p className="text-sm text-blue-800 leading-relaxed">
                                This is a decision-support tool for clinician use only. It is not a substitute for clinical judgment.
                                All recommendations must be evaluated and confirmed by a qualified healthcare provider.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;

import React from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
    const navigate = useNavigate();

    const handleRoleSelection = (role: 'doctor' | 'patient' | 'admin') => {
        // Navigate to dashboard with role information
        // You can modify this to navigate to different pages based on role
        navigate('/dashboard', { state: { role } });
    };

    return (
        <div className="login-container">
            <div className="login-bg-decoration">
                <div className="login-bg-orb-1"></div>
                <div className="login-bg-orb-2"></div>
            </div>

            <div className="login-card" style={{ maxWidth: '600px' }}>
                <div className="login-logo">
                    <div className="login-icon">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <h1 className="login-title">CDSS</h1>
                    <p className="login-subtitle">Clinical Decision Support System</p>
                    <p className="login-tagline">Select Your Role to Continue</p>
                </div>

                <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {/* Doctor Button */}
                    <button
                        onClick={() => handleRoleSelection('doctor')}
                        className="role-button"
                        style={{
                            background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                            padding: '1.5rem 2rem',
                            borderRadius: '1rem',
                            border: 'none',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1.25rem',
                            boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px)';
                            e.currentTarget.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 15px rgba(59, 130, 246, 0.3)';
                        }}
                    >
                        <div style={{
                            width: '60px',
                            height: '60px',
                            background: 'rgba(255, 255, 255, 0.2)',
                            borderRadius: '0.75rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                        }}>
                            <svg width="32" height="32" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <div style={{ textAlign: 'left', flex: 1 }}>
                            <h3 style={{ color: 'white', fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Doctor</h3>
                            <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '0.95rem', margin: '0.25rem 0 0 0' }}>
                                Access patient records and diagnostic tools
                            </p>
                        </div>
                        <svg width="24" height="24" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    {/* Patient Button */}
                    <button
                        onClick={() => handleRoleSelection('patient')}
                        className="role-button"
                        style={{
                            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                            padding: '1.5rem 2rem',
                            borderRadius: '1rem',
                            border: 'none',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1.25rem',
                            boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px)';
                            e.currentTarget.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.3)';
                        }}
                    >
                        <div style={{
                            width: '60px',
                            height: '60px',
                            background: 'rgba(255, 255, 255, 0.2)',
                            borderRadius: '0.75rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                        }}>
                            <svg width="32" height="32" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <div style={{ textAlign: 'left', flex: 1 }}>
                            <h3 style={{ color: 'white', fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Patient</h3>
                            <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '0.95rem', margin: '0.25rem 0 0 0' }}>
                                View your medical history and appointments
                            </p>
                        </div>
                        <svg width="24" height="24" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    {/* Administrator Button */}
                    <button
                        onClick={() => handleRoleSelection('admin')}
                        className="role-button"
                        style={{
                            background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                            padding: '1.5rem 2rem',
                            borderRadius: '1rem',
                            border: 'none',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1.25rem',
                            boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px)';
                            e.currentTarget.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 15px rgba(139, 92, 246, 0.3)';
                        }}
                    >
                        <div style={{
                            width: '60px',
                            height: '60px',
                            background: 'rgba(255, 255, 255, 0.2)',
                            borderRadius: '0.75rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                        }}>
                            <svg width="32" height="32" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <div style={{ textAlign: 'left', flex: 1 }}>
                            <h3 style={{ color: 'white', fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Administrator</h3>
                            <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '0.95rem', margin: '0.25rem 0 0 0' }}>
                                Manage system settings and user accounts
                            </p>
                        </div>
                        <svg width="24" height="24" fill="none" stroke="white" viewBox="0 0 24 24" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>

                <div className="clinical-notice" style={{ marginTop: '2rem' }}>
                    <p className="clinical-notice-title">Clinical Use Only</p>
                    <p className="clinical-notice-text">
                        This system is for authorized healthcare professionals and patients. All actions are logged for compliance and quality assurance.
                    </p>
                </div>

                <div className="login-footer">
                    <p style={{ marginTop: '0.5rem' }}>Powered by AI • HIPAA Compliant • Secure</p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;

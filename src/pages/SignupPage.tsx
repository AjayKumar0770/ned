import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const SignupPage: React.FC = () => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState<'doctor' | 'nurse' | 'admin'>('doctor');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        // Validation
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        if (password.length < 8) {
            setError('Password must be at least 8 characters long');
            setLoading(false);
            return;
        }

        try {
            // Sign up the user with email confirmation
            const { data: authData, error: signUpError } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    emailRedirectTo: `${window.location.origin}/dashboard`,
                    data: {
                        full_name: fullName,
                        role: role,
                    },
                },
            });

            if (signUpError) throw signUpError;

            // Create user profile in the database
            if (authData.user) {
                const { error: profileError } = await supabase
                    .from('user_profiles')
                    .insert({
                        id: authData.user.id,
                        email: authData.user.email || email,
                        full_name: fullName,
                        role: role,
                        is_active: true,
                    });

                if (profileError) {
                    console.error('Profile creation error:', profileError);

                    // Show a warning but don't fail the signup
                    // The user can still verify their email and an admin can create their profile
                    setError(
                        `Account created but profile setup incomplete. ` +
                        `Error: ${profileError.message}. ` +
                        `Please contact an administrator or check the Supabase dashboard.`
                    );

                    // Still show the email verification message after a delay
                    setTimeout(() => {
                        setError('');
                        setSuccess(true);
                    }, 5000);
                    return;
                }
            }

            // Show success message
            setSuccess(true);
        } catch (err: any) {
            console.error('Signup error:', err);
            setError(err.message || 'Failed to create account');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="login-container">
                <div className="login-bg-decoration">
                    <div className="login-bg-orb-1"></div>
                    <div className="login-bg-orb-2"></div>
                </div>

                <div className="login-card">
                    <div className="text-center">
                        <div className="login-icon" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h2 className="login-title" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            Check Your Email
                        </h2>
                        <p className="login-subtitle" style={{ marginTop: '1rem', lineHeight: '1.6' }}>
                            We've sent a verification link to <strong>{email}</strong>
                        </p>
                        <p className="login-tagline" style={{ marginTop: '0.5rem', lineHeight: '1.6' }}>
                            Please check your email and click the verification link to activate your account. Once verified, you'll be able to sign in.
                        </p>
                        <div style={{ marginTop: '2rem' }}>
                            <Link to="/login" className="btn-submit" style={{ display: 'inline-block', textDecoration: 'none' }}>
                                Go to Sign In
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="login-container">
            <div className="login-bg-decoration">
                <div className="login-bg-orb-1"></div>
                <div className="login-bg-orb-2"></div>
            </div>

            <div className="login-card">
                <div className="login-logo">
                    <div className="login-icon">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                        </svg>
                    </div>
                    <h1 className="login-title">Create Account</h1>
                    <p className="login-subtitle">Join the CDSS Healthcare Platform</p>
                    <p className="login-tagline">For authorized healthcare professionals only</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="fullName" className="form-label">
                            Full Name
                        </label>
                        <input
                            id="fullName"
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="form-input"
                            placeholder="Dr. Jane Smith"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email" className="form-label">
                            Email Address
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="form-input"
                            placeholder="doctor@hospital.com"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="role" className="form-label">
                            Role
                        </label>
                        <select
                            id="role"
                            value={role}
                            onChange={(e) => setRole(e.target.value as any)}
                            className="form-input"
                            required
                        >
                            <option value="doctor">Doctor</option>
                            <option value="nurse">Nurse</option>
                            <option value="admin">Administrator</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="password" className="form-label">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="form-input"
                            placeholder="••••••••"
                            required
                            minLength={8}
                        />
                        <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
                            Minimum 8 characters
                        </p>
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword" className="form-label">
                            Confirm Password
                        </label>
                        <input
                            id="confirmPassword"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="form-input"
                            placeholder="••••••••"
                            required
                            minLength={8}
                        />
                    </div>

                    {error && (
                        <div className="alert-error">
                            <p className="alert-error-text">{error}</p>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-submit"
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>
                </form>

                <div className="clinical-notice">
                    <p className="clinical-notice-title">Email Verification Required</p>
                    <p className="clinical-notice-text">
                        After creating your account, you'll receive a verification email. You must verify your email address before you can sign in to the system.
                    </p>
                </div>

                <div className="login-footer">
                    <p>
                        Already have an account?{' '}
                        <Link to="/login" style={{ color: '#3b82f6', fontWeight: 600, textDecoration: 'none' }}>
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;

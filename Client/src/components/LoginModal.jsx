import React, { useState } from 'react';
import { useAppContext } from '../context/appContext.js';
import { toast } from 'react-hot-toast';

const LoginModal = () => {
    const { showLogin, setShowLogin, authModalState, setAuthModalState, loginUser, registerUser } = useAppContext();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('customer'); // 'customer' | 'owner'
    const [showPassword, setShowPassword] = useState(false);
    const [forgotSubmitted, setForgotSubmitted] = useState(false);
    const [resetSubmitted, setResetSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    if (!showLogin) return null;

    const handleClose = () => {
        setShowLogin(false);
        setForgotSubmitted(false);
        setResetSubmitted(false);
    };

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        await loginUser(email, password);
        setLoading(false);
    };

    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        if (password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return;
        }
        setLoading(true);
        await registerUser(name, email, password, role, phone);
        setLoading(false);
    };

    const handleForgotSubmit = (e) => {
        e.preventDefault();
        if (!email) {
            toast.error('Please enter your registered email');
            return;
        }
        setLoading(true);
        setTimeout(() => {
            setForgotSubmitted(true);
            setLoading(false);
            toast.success('Password reset link sent to your email!');
        }, 600);
    };

    const handleResetSubmit = (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }
        if (password.length < 6) {
            toast.error('Password must be at least 6 characters');
            return;
        }
        setLoading(true);
        setTimeout(() => {
            setResetSubmitted(true);
            setLoading(false);
            toast.success('Password reset successfully! Please log in.');
        }, 600);
    };

    const handleSocialLogin = (provider) => {
        toast.success(`Connected with ${provider}! Logged in as Sanket.`);
        loginUser(`${provider.toLowerCase()}user@openride.io`, 'socialpass123');
    };

    return (
        <div 
            onClick={handleClose} 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/70 backdrop-blur-md animate-fadeIn"
        >
            <div 
                onClick={(e) => e.stopPropagation()} 
                className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-border overflow-hidden transform transition-all duration-300"
            >
                {/* Header bar with branding & close button */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-border bg-surface">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-navy-950 flex items-center justify-center text-white font-black text-base shadow-sm">
                            O
                        </div>
                        <span className="text-lg font-bold text-navy-950">
                            Open<span className="text-accent">Ride</span>
                        </span>
                    </div>
                    <button 
                        onClick={handleClose}
                        className="p-1.5 rounded-lg text-text-muted hover:text-navy-950 hover:bg-slate-200 transition-colors cursor-pointer"
                        aria-label="Close dialog"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="p-6 sm:p-8">
                    {/* LOGIN VIEW */}
                    {authModalState === 'login' && (
                        <div>
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-navy-950 tracking-tight">Welcome Back</h2>
                                <p className="text-sm text-text-secondary mt-1">Sign in to your OpenRide account</p>
                            </div>

                            <form onSubmit={handleLoginSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                                        Email Address
                                    </label>
                                    <input 
                                        type="text" 
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="name@example.com or username"
                                        className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                                    />
                                </div>

                                <div>
                                    <div className="flex items-center justify-between mb-1.5">
                                        <label className="block text-xs font-bold uppercase tracking-wider text-text-muted">
                                            Password
                                        </label>
                                        <button 
                                            type="button"
                                            onClick={() => setAuthModalState('forgot')}
                                            className="text-xs font-semibold text-accent hover:text-accent-dark transition-colors"
                                        >
                                            Forgot password?
                                        </button>
                                    </div>
                                    <div className="relative">
                                        <input 
                                            type={showPassword ? "text" : "password"} 
                                            required
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="w-full pl-4 pr-10 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                                        />
                                        <button 
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-3 text-text-muted hover:text-navy-950 transition-colors"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                {showPassword ? (
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
                                                ) : (
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                )}
                                            </svg>
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <input 
                                        type="checkbox" 
                                        id="remember" 
                                        className="rounded border-border text-accent focus:ring-accent w-4 h-4"
                                    />
                                    <label htmlFor="remember" className="text-xs text-text-secondary font-medium cursor-pointer">
                                        Keep me signed in on this device
                                    </label>
                                </div>

                                <button 
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-3.5 bg-navy-950 hover:bg-navy-900 text-white font-semibold text-sm rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                                >
                                    {loading ? 'Signing in...' : 'Sign In'}
                                </button>
                            </form>

                            {/* Divider & Social Auth */}
                            <div className="relative my-6 text-center">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-border-light"></div>
                                </div>
                                <span className="relative px-3 bg-white text-xs font-semibold text-text-muted uppercase">
                                    Or continue with
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <button 
                                    type="button"
                                    onClick={() => handleSocialLogin('Google')}
                                    className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-border bg-surface hover:bg-slate-100 text-xs font-semibold text-navy-950 transition-colors cursor-pointer"
                                >
                                    <span>Google</span>
                                </button>
                                <button 
                                    type="button"
                                    onClick={() => handleSocialLogin('GitHub')}
                                    className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-border bg-surface hover:bg-slate-100 text-xs font-semibold text-navy-950 transition-colors cursor-pointer"
                                >
                                    <span>GitHub</span>
                                </button>
                            </div>

                            <p className="text-center text-xs text-text-secondary mt-6">
                                Don't have an account?{' '}
                                <button 
                                    type="button"
                                    onClick={() => setAuthModalState('register')}
                                    className="font-bold text-accent hover:underline cursor-pointer"
                                >
                                    Create account
                                </button>
                            </p>
                        </div>
                    )}

                    {/* REGISTER VIEW */}
                    {authModalState === 'register' && (
                        <div>
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-navy-950 tracking-tight">Create Account</h2>
                                <p className="text-sm text-text-secondary mt-1">Join OpenRide to book or list vehicles</p>
                            </div>

                            {/* Role Selector Tabs */}
                            <div className="grid grid-cols-2 gap-1.5 p-1 bg-surface rounded-xl border border-border mb-5">
                                <button
                                    type="button"
                                    onClick={() => setRole('customer')}
                                    className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                                        role === 'customer' 
                                            ? 'bg-white text-navy-950 shadow-sm' 
                                            : 'text-text-muted hover:text-navy-950'
                                    }`}
                                >
                                    🚗 Renter / Customer
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole('owner')}
                                    className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                                        role === 'owner' 
                                            ? 'bg-white text-navy-950 shadow-sm' 
                                            : 'text-text-muted hover:text-navy-950'
                                    }`}
                                >
                                    👑 Fleet Owner
                                </button>
                            </div>

                            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1">
                                        Full Name
                                    </label>
                                    <input 
                                        type="text" 
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Sanket Patil"
                                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1">
                                        Email Address
                                    </label>
                                    <input 
                                        type="email" 
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="sanket@example.com"
                                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1">
                                        Phone Number
                                    </label>
                                    <input 
                                        type="tel" 
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="+91 98765 43210"
                                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1">
                                        Password
                                    </label>
                                    <input 
                                        type="password" 
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Minimum 6 characters"
                                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent outline-none"
                                    />
                                </div>

                                <div className="flex items-start gap-2 pt-1">
                                    <input 
                                        type="checkbox" 
                                        required 
                                        id="terms" 
                                        className="mt-0.5 rounded border-border text-accent focus:ring-accent w-4 h-4"
                                    />
                                    <label htmlFor="terms" className="text-xs text-text-secondary leading-snug">
                                        I agree to OpenRide's <a href="#" className="text-accent underline">Terms of Service</a> and <a href="#" className="text-accent underline">Privacy Policy</a>.
                                    </label>
                                </div>

                                <button 
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-3.5 bg-navy-950 hover:bg-navy-900 text-white font-semibold text-sm rounded-xl shadow-md transition-all cursor-pointer mt-2"
                                >
                                    {loading ? 'Creating Account...' : `Register as ${role === 'owner' ? 'Fleet Owner' : 'Customer'}`}
                                </button>
                            </form>

                            <p className="text-center text-xs text-text-secondary mt-5">
                                Already have an account?{' '}
                                <button 
                                    type="button"
                                    onClick={() => setAuthModalState('login')}
                                    className="font-bold text-accent hover:underline cursor-pointer"
                                >
                                    Sign In
                                </button>
                            </p>
                        </div>
                    )}

                    {/* FORGOT PASSWORD VIEW */}
                    {authModalState === 'forgot' && (
                        <div>
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-navy-950 tracking-tight">Forgot Password</h2>
                                <p className="text-sm text-text-secondary mt-1">
                                    Enter your registered email and we'll send you a password reset link.
                                </p>
                            </div>

                            {!forgotSubmitted ? (
                                <form onSubmit={handleForgotSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                                            Registered Email
                                        </label>
                                        <input 
                                            type="email" 
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="name@example.com"
                                            className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent outline-none"
                                        />
                                    </div>

                                    <button 
                                        type="submit"
                                        disabled={loading}
                                        className="w-full py-3.5 bg-navy-950 hover:bg-navy-900 text-white font-semibold text-sm rounded-xl shadow-md transition-all cursor-pointer"
                                    >
                                        {loading ? 'Sending...' : 'Send Reset Link'}
                                    </button>
                                </form>
                            ) : (
                                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                                    <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-xl">
                                        ✉️
                                    </div>
                                    <h4 className="font-bold text-emerald-900 text-base">Check Your Inbox</h4>
                                    <p className="text-xs text-emerald-700">
                                        We sent reset instructions to <span className="font-bold">{email}</span>.
                                    </p>
                                    <button 
                                        type="button"
                                        onClick={() => setAuthModalState('reset')}
                                        className="inline-block mt-2 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors"
                                    >
                                        Proceed to Reset Code/Password
                                    </button>
                                </div>
                            )}

                            <p className="text-center text-xs text-text-secondary mt-6">
                                Remembered your password?{' '}
                                <button 
                                    type="button"
                                    onClick={() => setAuthModalState('login')}
                                    className="font-bold text-accent hover:underline cursor-pointer"
                                >
                                    Back to Sign In
                                </button>
                            </p>
                        </div>
                    )}

                    {/* RESET PASSWORD VIEW */}
                    {authModalState === 'reset' && (
                        <div>
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-navy-950 tracking-tight">Reset Password</h2>
                                <p className="text-sm text-text-secondary mt-1">Set a new password for your account</p>
                            </div>

                            {!resetSubmitted ? (
                                <form onSubmit={handleResetSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                                            New Password
                                        </label>
                                        <input 
                                            type="password" 
                                            required
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent outline-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                                            Confirm New Password
                                        </label>
                                        <input 
                                            type="password" 
                                            required
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent outline-none"
                                        />
                                    </div>

                                    <button 
                                        type="submit"
                                        disabled={loading}
                                        className="w-full py-3.5 bg-navy-950 hover:bg-navy-900 text-white font-semibold text-sm rounded-xl shadow-md transition-all cursor-pointer"
                                    >
                                        {loading ? 'Updating...' : 'Update Password'}
                                    </button>
                                </form>
                            ) : (
                                <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 text-center space-y-2">
                                    <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mx-auto text-xl">
                                        ✅
                                    </div>
                                    <h4 className="font-bold text-navy-950 text-base">Password Reset Complete</h4>
                                    <p className="text-xs text-text-secondary">
                                        Your password has been successfully updated.
                                    </p>
                                    <button 
                                        type="button"
                                        onClick={() => setAuthModalState('login')}
                                        className="inline-block mt-2 px-4 py-2.5 bg-navy-950 hover:bg-navy-900 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors"
                                    >
                                        Sign In Now
                                    </button>
                                </div>
                            )}

                            <p className="text-center text-xs text-text-secondary mt-6">
                                <button 
                                    type="button"
                                    onClick={() => setAuthModalState('login')}
                                    className="font-bold text-accent hover:underline cursor-pointer"
                                >
                                    Back to Sign In
                                </button>
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LoginModal;

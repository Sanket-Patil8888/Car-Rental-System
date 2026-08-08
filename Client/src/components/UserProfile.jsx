import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { toast } from 'react-hot-toast';

const UserProfile = () => {
    const { user, updateUserProfile, logout, isOwner, setIsOwner, navigate } = useAppContext();

    const [activeTab, setActiveTab] = useState('personal'); // 'personal' | 'security' | 'preferences'
    
    // Personal Info Form State
    const [name, setName] = useState(user?.name || 'Sanket Patil');
    const [email, setEmail] = useState(user?.email || 'sanket@example.com');
    const [phone, setPhone] = useState(user?.phone || '+91 98765 43210');
    const [location, setLocation] = useState(user?.location || 'Pune, India');
    const [licenseNumber, setLicenseNumber] = useState(user?.licenseNumber || 'MH12 2024 0098765');
    const [address, setAddress] = useState(user?.address || 'Baner Road, Pune, Maharashtra 411045');

    // Security Form State
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

    // Preferences State
    const [emailAlerts, setEmailAlerts] = useState(true);
    const [smsAlerts, setSmsAlerts] = useState(true);
    const [preferredCurrency, setPreferredCurrency] = useState('₹');

    if (!user) {
        return (
            <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center bg-surface px-4">
                <div className="bg-white p-8 rounded-2xl border border-border text-center max-w-md shadow-lg">
                    <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4 text-2xl">
                        🔒
                    </div>
                    <h2 className="text-xl font-bold text-navy-950 mb-2">Authentication Required</h2>
                    <p className="text-sm text-text-secondary mb-6">Please log in to view and manage your profile settings.</p>
                    <button 
                        onClick={() => navigate('/')}
                        className="px-6 py-2.5 bg-navy-950 hover:bg-navy-900 text-white font-semibold text-sm rounded-xl cursor-pointer"
                    >
                        Return to Home Page
                    </button>
                </div>
            </div>
        );
    }

    const handleSavePersonalInfo = (e) => {
        e.preventDefault();
        updateUserProfile({
            name,
            phone,
            location,
            licenseNumber,
            address
        });
    };

    const handleChangePassword = (e) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            toast.error('New passwords do not match');
            return;
        }
        if (newPassword.length < 6) {
            toast.error('Password must be at least 6 characters');
            return;
        }
        toast.success('Password updated successfully!');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };

    const handleAvatarUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            updateUserProfile({ image: imageUrl });
            toast.success('Avatar updated successfully!');
        }
    };

    const toggleRole = () => {
        const newRole = user.role === 'owner' ? 'customer' : 'owner';
        updateUserProfile({ role: newRole });
        setIsOwner(newRole === 'owner');
        toast.success(`Switched role to ${newRole === 'owner' ? 'Fleet Owner' : 'Customer'}`);
    };

    return (
        <div className="min-h-screen pt-28 pb-20 bg-surface">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Profile Header Banner */}
                <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-sm mb-8">
                    <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
                        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                            
                            {/* Avatar */}
                            <div className="relative group">
                                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-navy-950 text-white flex items-center justify-center font-bold text-3xl overflow-hidden shadow-inner border-4 border-slate-100">
                                    {user.image ? (
                                        <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
                                    ) : (
                                        user.name ? user.name.charAt(0).toUpperCase() : 'U'
                                    )}
                                </div>
                                <label className="absolute bottom-0 right-0 p-2 bg-accent text-white rounded-full shadow-md cursor-pointer hover:bg-accent-hover transition-colors">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
                                </label>
                            </div>

                            {/* Info */}
                            <div>
                                <div className="flex items-center justify-center sm:justify-start gap-3">
                                    <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-950">{user.name}</h1>
                                    <span className={`px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                                        user.role === 'owner' 
                                            ? 'bg-amber-100 text-amber-800 border border-amber-300' 
                                            : 'bg-accent-light text-accent-dark border border-sky-200'
                                    }`}>
                                        {user.role === 'owner' ? '👑 Fleet Owner' : '🚗 Customer'}
                                    </span>
                                </div>
                                <p className="text-sm text-text-secondary mt-1">{user.email}</p>
                                <p className="text-xs text-text-muted mt-2">
                                    Member since {user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : '2026'}
                                </p>
                            </div>
                        </div>

                        {/* Top Actions */}
                        <div className="flex flex-wrap items-center gap-3">
                            <button
                                onClick={toggleRole}
                                className="px-4 py-2 bg-surface hover:bg-slate-100 text-navy-950 text-xs font-semibold rounded-lg border border-border transition-colors cursor-pointer"
                            >
                                Switch to {user.role === 'owner' ? 'Customer View' : 'Fleet Owner Mode'}
                            </button>
                            <button
                                onClick={logout}
                                className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold rounded-lg border border-red-200 transition-colors cursor-pointer"
                            >
                                Log Out
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    
                    {/* Left Nav Tabs */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl border border-border p-3 space-y-1 shadow-sm">
                            <button
                                onClick={() => setActiveTab('personal')}
                                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${
                                    activeTab === 'personal'
                                        ? 'bg-navy-950 text-white shadow-sm'
                                        : 'text-text-secondary hover:text-navy-950 hover:bg-surface'
                                }`}
                            >
                                <span>Personal Information</span>
                                <span>👤</span>
                            </button>
                            <button
                                onClick={() => setActiveTab('security')}
                                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${
                                    activeTab === 'security'
                                        ? 'bg-navy-950 text-white shadow-sm'
                                        : 'text-text-secondary hover:text-navy-950 hover:bg-surface'
                                }`}
                            >
                                <span>Security & Auth</span>
                                <span>🔒</span>
                            </button>
                            <button
                                onClick={() => setActiveTab('preferences')}
                                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${
                                    activeTab === 'preferences'
                                        ? 'bg-navy-950 text-white shadow-sm'
                                        : 'text-text-secondary hover:text-navy-950 hover:bg-surface'
                                }`}
                            >
                                <span>Preferences</span>
                                <span>⚙️</span>
                            </button>
                        </div>
                    </div>

                    {/* Right Form Panels */}
                    <div className="lg:col-span-3">
                        <div className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-sm">
                            
                            {/* TAB 1: PERSONAL INFORMATION */}
                            {activeTab === 'personal' && (
                                <div>
                                    <h2 className="text-xl font-bold text-navy-950 mb-1">Personal Details</h2>
                                    <p className="text-xs text-text-muted mb-6">Manage your contact and identification information</p>

                                    <form onSubmit={handleSavePersonalInfo} className="space-y-4">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                                                    Full Name
                                                </label>
                                                <input 
                                                    type="text"
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent outline-none"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                                                    Email Address (Account ID)
                                                </label>
                                                <input 
                                                    type="email"
                                                    disabled
                                                    value={email}
                                                    className="w-full px-4 py-3 rounded-lg border border-border bg-slate-100 text-slate-500 text-sm font-medium cursor-not-allowed"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                                                    Phone Number
                                                </label>
                                                <input 
                                                    type="tel"
                                                    value={phone}
                                                    onChange={(e) => setPhone(e.target.value)}
                                                    className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent outline-none"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                                                    Driving License Number
                                                </label>
                                                <input 
                                                    type="text"
                                                    value={licenseNumber}
                                                    onChange={(e) => setLicenseNumber(e.target.value)}
                                                    className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent outline-none"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                                                City / Location
                                            </label>
                                            <input 
                                                type="text"
                                                value={location}
                                                onChange={(e) => setLocation(e.target.value)}
                                                className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                                                Residential Address
                                            </label>
                                            <textarea 
                                                rows={3}
                                                value={address}
                                                onChange={(e) => setAddress(e.target.value)}
                                                className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium focus:ring-2 focus:ring-accent outline-none resize-none"
                                            />
                                        </div>

                                        <div className="pt-4">
                                            <button 
                                                type="submit"
                                                className="px-6 py-3 bg-navy-950 hover:bg-navy-900 text-white font-semibold text-sm rounded-xl shadow cursor-pointer transition-all"
                                            >
                                                Save Profile Changes
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            )}

                            {/* TAB 2: SECURITY */}
                            {activeTab === 'security' && (
                                <div className="space-y-8">
                                    <div>
                                        <h2 className="text-xl font-bold text-navy-950 mb-1">Change Password</h2>
                                        <p className="text-xs text-text-muted mb-6">Ensure your account uses a strong password</p>

                                        <form onSubmit={handleChangePassword} className="space-y-4 max-w-lg">
                                            <div>
                                                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                                                    Current Password
                                                </label>
                                                <input 
                                                    type="password"
                                                    required
                                                    value={currentPassword}
                                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                                    placeholder="••••••••"
                                                    className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm outline-none focus:ring-2 focus:ring-accent"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                                                    New Password
                                                </label>
                                                <input 
                                                    type="password"
                                                    required
                                                    value={newPassword}
                                                    onChange={(e) => setNewPassword(e.target.value)}
                                                    placeholder="Minimum 6 characters"
                                                    className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm outline-none focus:ring-2 focus:ring-accent"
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
                                                    placeholder="Confirm new password"
                                                    className="w-full px-4 py-3 rounded-lg border border-border bg-surface text-navy-950 text-sm outline-none focus:ring-2 focus:ring-accent"
                                                />
                                            </div>

                                            <button 
                                                type="submit"
                                                className="px-6 py-3 bg-navy-950 hover:bg-navy-900 text-white font-semibold text-sm rounded-xl shadow cursor-pointer transition-all"
                                            >
                                                Update Password
                                            </button>
                                        </form>
                                    </div>

                                    {/* 2FA Toggle */}
                                    <div className="pt-6 border-t border-border-light">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h3 className="text-base font-bold text-navy-950">Two-Factor Authentication (2FA)</h3>
                                                <p className="text-xs text-text-secondary">Add an extra layer of security to your OpenRide account</p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setTwoFactorEnabled(!twoFactorEnabled);
                                                    toast.success(`2FA ${!twoFactorEnabled ? 'Enabled' : 'Disabled'}`);
                                                }}
                                                className={`w-12 h-6 rounded-full transition-colors p-1 cursor-pointer flex items-center ${
                                                    twoFactorEnabled ? 'bg-emerald-500 justify-end' : 'bg-slate-300 justify-start'
                                                }`}
                                            >
                                                <span className="w-4 h-4 rounded-full bg-white shadow-sm inline-block" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Active Sessions */}
                                    <div className="pt-6 border-t border-border-light">
                                        <h3 className="text-base font-bold text-navy-950 mb-3">Active Sessions</h3>
                                        <div className="p-4 rounded-xl bg-surface border border-border flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <span className="text-2xl">💻</span>
                                                <div>
                                                    <p className="text-sm font-bold text-navy-950">Chrome on Windows (Current Session)</p>
                                                    <p className="text-xs text-text-muted">Pune, India • Active Now</p>
                                                </div>
                                            </div>
                                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                                ACTIVE
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* TAB 3: PREFERENCES */}
                            {activeTab === 'preferences' && (
                                <div>
                                    <h2 className="text-xl font-bold text-navy-950 mb-1">Account Preferences</h2>
                                    <p className="text-xs text-text-muted mb-6">Customize notification settings and regional formats</p>

                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between pb-4 border-b border-border-light">
                                            <div>
                                                <h4 className="text-sm font-bold text-navy-950">Email Notifications</h4>
                                                <p className="text-xs text-text-secondary">Receive booking confirmations and rental updates</p>
                                            </div>
                                            <input 
                                                type="checkbox"
                                                checked={emailAlerts}
                                                onChange={(e) => setEmailAlerts(e.target.checked)}
                                                className="w-5 h-5 text-accent rounded border-border focus:ring-accent"
                                            />
                                        </div>

                                        <div className="flex items-center justify-between pb-4 border-b border-border-light">
                                            <div>
                                                <h4 className="text-sm font-bold text-navy-950">SMS Alerts</h4>
                                                <p className="text-xs text-text-secondary">Get Instant SMS reminders for pickup & drop dates</p>
                                            </div>
                                            <input 
                                                type="checkbox"
                                                checked={smsAlerts}
                                                onChange={(e) => setSmsAlerts(e.target.checked)}
                                                className="w-5 h-5 text-accent rounded border-border focus:ring-accent"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-1.5">
                                                Preferred Display Currency
                                            </label>
                                            <select
                                                value={preferredCurrency}
                                                onChange={(e) => setPreferredCurrency(e.target.value)}
                                                className="w-full max-w-xs px-4 py-2.5 rounded-lg border border-border bg-surface text-navy-950 text-sm font-medium outline-none"
                                            >
                                                <option value="₹">₹ (INR - Indian Rupee)</option>
                                                <option value="$">$ (USD - US Dollar)</option>
                                                <option value="€">€ (EUR - Euro)</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default UserProfile;

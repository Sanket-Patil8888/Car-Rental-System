import React, { useState } from 'react'
import { toast } from 'react-hot-toast'

const Settings = () => {
  const [saved, setSaved] = useState(false)

  const [platform, setPlatform] = useState({
    name: 'OpenRide',
    tagline: 'Drive the Future',
    currency: 'INR (₹)',
    timezone: 'Asia/Kolkata (IST)',
    supportEmail: 'support@openride.in',
    supportPhone: '+91 98765 43210',
    maintenanceMode: false,
    allowNewRegistrations: true,
    requireEmailVerification: true,
    autoConfirmBookings: false,
    maxBookingDays: 30,
    minAdvanceHours: 2,
    depositPercent: 20,
    cancellationPolicy: 'flexible',
    platformFee: 5,
  })

  const [notifications, setNotifications] = useState({
    bookingConfirmation: true,
    bookingReminder: true,
    paymentReceipt: true,
    cancellationAlert: true,
    reviewReminder: false,
    weeklyReport: true,
    lowFleetAlert: true,
  })

  const [security, setSecurity] = useState({
    twoFactorAdmin: true,
    sessionTimeout: 60,
    ipWhitelisting: false,
    activityLogs: true,
  })

  const handleSave = (section) => {
    setSaved(true)
    toast.success(`${section} settings saved successfully!`)
    setTimeout(() => setSaved(false), 2000)
  }

  const toggleNotif = (key) => setNotifications((p) => ({ ...p, [key]: !p[key] }))
  const toggleSecurity = (key) => setSecurity((p) => ({ ...p, [key]: !p[key] }))

  const Toggle = ({ checked, onChange, label }) => (
    <div className="flex items-center justify-between py-2.5 border-b border-border-light last:border-0">
      <span className="text-xs font-semibold text-navy-950">{label}</span>
      <button
        type="button"
        onClick={onChange}
        className={`relative w-10 h-5.5 rounded-full transition-colors cursor-pointer ${checked ? 'bg-accent' : 'bg-slate-200'}`}
      >
        <span className={`absolute top-0.5 w-4.5 h-4.5 bg-white rounded-full shadow transition-transform duration-200 ${checked ? 'translate-x-5' : 'translate-x-0.5'}`} />
      </button>
    </div>
  )

  return (
    <div className="space-y-6 max-w-3xl">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-navy-950 tracking-tight">Platform Settings</h1>
        <p className="text-sm text-text-secondary mt-0.5">Configure OpenRide's operational rules, policies, and system preferences</p>
      </div>

      {/* Platform Identity */}
      <div className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-5">
        <h2 className="text-xs font-extrabold text-navy-950 uppercase tracking-wider pb-2 border-b border-border flex items-center gap-2">
          🏢 Platform Identity
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            ['Platform Name', 'name', 'text'],
            ['Tagline', 'tagline', 'text'],
            ['Support Email', 'supportEmail', 'email'],
            ['Support Phone', 'supportPhone', 'text'],
          ].map(([label, key, type]) => (
            <div key={key}>
              <label className="text-[10px] font-bold uppercase tracking-wider text-text-muted">{label}</label>
              <input type={type} value={platform[key]} onChange={(e) => setPlatform((p) => ({ ...p, [key]: e.target.value }))}
                className="mt-1 w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-xs font-bold outline-none focus:border-accent transition-colors"
              />
            </div>
          ))}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Currency</label>
            <select value={platform.currency} onChange={(e) => setPlatform((p) => ({ ...p, currency: e.target.value }))}
              className="mt-1 w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-xs font-bold outline-none focus:border-accent"
            >
              <option>INR (₹)</option>
              <option>USD ($)</option>
              <option>EUR (€)</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Timezone</label>
            <select value={platform.timezone} onChange={(e) => setPlatform((p) => ({ ...p, timezone: e.target.value }))}
              className="mt-1 w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-xs font-bold outline-none focus:border-accent"
            >
              <option>Asia/Kolkata (IST)</option>
              <option>America/New_York (EST)</option>
              <option>Europe/London (GMT)</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end">
          <button onClick={() => handleSave('Platform')} className="px-5 py-2.5 bg-navy-950 text-white text-xs font-extrabold rounded-xl cursor-pointer hover:bg-navy-900 transition-colors shadow">
            Save Platform Settings
          </button>
        </div>
      </div>

      {/* Booking Policies */}
      <div className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-5">
        <h2 className="text-xs font-extrabold text-navy-950 uppercase tracking-wider pb-2 border-b border-border flex items-center gap-2">
          📋 Booking Policies
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            ['Max Booking Duration (days)', 'maxBookingDays', 'number'],
            ['Min Advance Notice (hours)', 'minAdvanceHours', 'number'],
            ['Security Deposit (%)', 'depositPercent', 'number'],
            ['Platform Fee (%)', 'platformFee', 'number'],
          ].map(([label, key, type]) => (
            <div key={key}>
              <label className="text-[10px] font-bold uppercase tracking-wider text-text-muted">{label}</label>
              <input type={type} value={platform[key]} onChange={(e) => setPlatform((p) => ({ ...p, [key]: e.target.value }))}
                className="mt-1 w-full px-3 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-xs font-bold outline-none focus:border-accent transition-colors"
              />
            </div>
          ))}
        </div>

        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Cancellation Policy</label>
          <div className="mt-2 flex gap-2">
            {['flexible', 'moderate', 'strict'].map((p) => (
              <button key={p} type="button" onClick={() => setPlatform((prev) => ({ ...prev, cancellationPolicy: p }))}
                className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold border capitalize transition-all cursor-pointer ${
                  platform.cancellationPolicy === p ? 'bg-navy-950 text-white border-navy-950 shadow' : 'bg-surface border-border text-text-muted hover:border-navy-950'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <p className="text-[10px] text-text-muted mt-1.5">
            {platform.cancellationPolicy === 'flexible' && 'Full refund if cancelled 24+ hours before pickup.'}
            {platform.cancellationPolicy === 'moderate' && 'Full refund if cancelled 5+ days before pickup.'}
            {platform.cancellationPolicy === 'strict' && '50% refund only if cancelled 7+ days before pickup.'}
          </p>
        </div>

        <div className="space-y-0">
          <Toggle label="Auto-confirm new bookings" checked={platform.autoConfirmBookings} onChange={() => setPlatform((p) => ({ ...p, autoConfirmBookings: !p.autoConfirmBookings }))} />
          <Toggle label="Allow new user registrations" checked={platform.allowNewRegistrations} onChange={() => setPlatform((p) => ({ ...p, allowNewRegistrations: !p.allowNewRegistrations }))} />
          <Toggle label="Require email verification" checked={platform.requireEmailVerification} onChange={() => setPlatform((p) => ({ ...p, requireEmailVerification: !p.requireEmailVerification }))} />
          <div className="flex items-center justify-between py-2.5">
            <div>
              <span className="text-xs font-bold text-red-600">🔧 Maintenance Mode</span>
              <p className="text-[10px] text-text-muted">Disables the site for all non-admin users</p>
            </div>
            <button type="button" onClick={() => {
              setPlatform((p) => ({ ...p, maintenanceMode: !p.maintenanceMode }))
              toast(platform.maintenanceMode ? 'Maintenance mode deactivated' : 'Maintenance mode activated — site is now offline for customers', { icon: '🔧' })
            }}
              className={`relative w-10 h-5.5 rounded-full transition-colors cursor-pointer ${platform.maintenanceMode ? 'bg-red-500' : 'bg-slate-200'}`}
            >
              <span className={`absolute top-0.5 w-4.5 h-4.5 bg-white rounded-full shadow transition-transform duration-200 ${platform.maintenanceMode ? 'translate-x-5' : 'translate-x-0.5'}`} />
            </button>
          </div>
        </div>

        <div className="flex justify-end">
          <button onClick={() => handleSave('Booking Policy')} className="px-5 py-2.5 bg-navy-950 text-white text-xs font-extrabold rounded-xl cursor-pointer hover:bg-navy-900 transition-colors shadow">
            Save Booking Policies
          </button>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-4">
        <h2 className="text-xs font-extrabold text-navy-950 uppercase tracking-wider pb-2 border-b border-border flex items-center gap-2">
          🔔 Notification Settings
        </h2>
        <div className="space-y-0">
          {[
            ['bookingConfirmation', 'Send booking confirmation emails to customers'],
            ['bookingReminder', 'Send 24hr pickup reminder to customers'],
            ['paymentReceipt', 'Email payment receipts after successful transactions'],
            ['cancellationAlert', 'Alert admin on every cancellation'],
            ['reviewReminder', 'Prompt customers to leave reviews after return'],
            ['weeklyReport', 'Send weekly performance report to admin'],
            ['lowFleetAlert', 'Alert when available fleet drops below 5 vehicles'],
          ].map(([key, label]) => (
            <Toggle key={key} label={label} checked={notifications[key]} onChange={() => toggleNotif(key)} />
          ))}
        </div>
        <div className="flex justify-end">
          <button onClick={() => handleSave('Notification')} className="px-5 py-2.5 bg-navy-950 text-white text-xs font-extrabold rounded-xl cursor-pointer hover:bg-navy-900 transition-colors shadow">
            Save Notification Settings
          </button>
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-4">
        <h2 className="text-xs font-extrabold text-navy-950 uppercase tracking-wider pb-2 border-b border-border flex items-center gap-2">
          🔒 Security
        </h2>
        <div className="space-y-0">
          <Toggle label="Require 2FA for admin accounts" checked={security.twoFactorAdmin} onChange={() => toggleSecurity('twoFactorAdmin')} />
          <Toggle label="IP whitelisting for admin access" checked={security.ipWhitelisting} onChange={() => toggleSecurity('ipWhitelisting')} />
          <Toggle label="Maintain activity audit logs" checked={security.activityLogs} onChange={() => toggleSecurity('activityLogs')} />
        </div>
        <div>
          <label className="text-[10px] font-bold uppercase tracking-wider text-text-muted">Admin Session Timeout (minutes)</label>
          <input type="number" value={security.sessionTimeout} onChange={(e) => setSecurity((p) => ({ ...p, sessionTimeout: Number(e.target.value) }))}
            className="mt-1 w-32 px-3 py-2.5 rounded-xl border border-border bg-surface text-navy-950 text-xs font-bold outline-none focus:border-accent transition-colors"
          />
        </div>
        <div className="flex justify-end">
          <button onClick={() => handleSave('Security')} className="px-5 py-2.5 bg-navy-950 text-white text-xs font-extrabold rounded-xl cursor-pointer hover:bg-navy-900 transition-colors shadow">
            Save Security Settings
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50 rounded-2xl border border-red-200 p-6 shadow-sm space-y-4">
        <h2 className="text-xs font-extrabold text-red-700 uppercase tracking-wider pb-2 border-b border-red-200">
          ⚠️ Danger Zone
        </h2>
        <div className="space-y-3">
          {[
            { label: 'Clear All Test Bookings', desc: 'Permanently removes all demo/test booking records from the database.', action: 'Clear Test Data' },
            { label: 'Reset Platform Settings', desc: 'Resets all configuration to factory defaults. This cannot be undone.', action: 'Reset to Defaults' },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between p-4 bg-white rounded-xl border border-red-200">
              <div>
                <p className="text-xs font-bold text-red-700">{item.label}</p>
                <p className="text-[10px] text-red-500 mt-0.5">{item.desc}</p>
              </div>
              <button
                onClick={() => toast.error(`${item.action} — disabled in demo mode for safety`)}
                className="px-4 py-2 text-[10px] font-extrabold text-red-600 border border-red-200 bg-red-50 rounded-lg hover:bg-red-100 cursor-pointer whitespace-nowrap"
              >
                {item.action}
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default Settings

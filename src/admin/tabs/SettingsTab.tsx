import React, { useState, useEffect } from 'react';
import { adminApi } from '../../services/adminApi';
import { Save, Lock, ShieldCheck, KeyRound, Check, RefreshCw, Eye, EyeOff } from 'lucide-react';

interface SettingsTabProps {
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({ onNotify }) => {
  const [settings, setSettings] = useState<any>(null);
  const [adminUser, setAdminUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);

  // Password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getSettings();
      setSettings(res.settings);
      setAdminUser(res.adminUser);
    } catch (err: any) {
      onNotify('error', err.message || 'Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSavingSettings(true);
      await adminApi.updateSettings(settings);
      onNotify('success', 'Site settings updated');
    } catch (err: any) {
      onNotify('error', err.message || 'Failed to update settings');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      onNotify('error', 'New passwords do not match');
      return;
    }
    if (newPassword.length < 8) {
      onNotify('error', 'Password must be at least 8 characters');
      return;
    }

    try {
      setChangingPassword(true);
      await adminApi.changePassword(currentPassword, newPassword);
      onNotify('success', 'Admin password changed successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      onNotify('error', err.message || 'Failed to update password');
    } finally {
      setChangingPassword(false);
    }
  };

  if (loading || !settings) {
    return <div className="py-12 text-center text-xs text-neutral-400">Loading settings...</div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in max-w-4xl">
      {/* Top Header */}
      <div className="pb-6 border-b border-white/[0.08]">
        <h1 className="font-display text-2xl font-bold text-white tracking-tight">
          System & Studio Settings
        </h1>
        <p className="text-xs text-neutral-400 mt-1">
          Configure telemetry, notifications, and security credentials.
        </p>
      </div>

      {/* Section 1: General Site Settings */}
      <form onSubmit={handleSaveSettings} className="bg-[#12141A] border border-white/10 rounded-xl p-6 sm:p-8 space-y-6 text-xs">
        <h3 className="font-display text-base font-bold text-white tracking-tight">
          General Site Configuration
        </h3>

        <div className="space-y-1">
          <label className="text-neutral-300 font-medium">Studio / Site Brand Name</label>
          <input
            type="text"
            value={settings.siteName}
            onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
            className="w-full p-2.5 bg-[#181B22] border border-white/10 rounded text-white"
          />
        </div>

        <div className="space-y-3 pt-2">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.trackingEnabled}
              onChange={(e) => setSettings({ ...settings, trackingEnabled: e.target.checked })}
              className="rounded bg-black/40 border-white/20"
            />
            <div>
              <span className="text-white font-medium block">Enable Real-Time Visitor Telemetry</span>
              <span className="text-[11px] text-neutral-400">
                Logs anonymous page views and project interactions without third-party cookies.
              </span>
            </div>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.notifyOnEnquiry}
              onChange={(e) => setSettings({ ...settings, notifyOnEnquiry: e.target.checked })}
              className="rounded bg-black/40 border-white/20"
            />
            <div>
              <span className="text-white font-medium block">Owner Inbound Notifications</span>
              <span className="text-[11px] text-neutral-400">
                Highlights new client submissions in the dashboard top bar.
              </span>
            </div>
          </label>
        </div>

        <div className="pt-4 border-t border-white/10 flex justify-end">
          <button
            type="submit"
            disabled={savingSettings}
            className="px-5 py-2 bg-white text-black font-semibold rounded text-xs hover:bg-neutral-200 transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            {savingSettings ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            <span>Save Site Settings</span>
          </button>
        </div>
      </form>

      {/* Section 2: Security & Password Update */}
      <div className="bg-[#12141A] border border-white/10 rounded-xl p-6 sm:p-8 space-y-6 text-xs">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div>
            <h3 className="font-display text-base font-bold text-white tracking-tight flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>Owner Security Credentials</span>
            </h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              Logged in as <strong className="text-white">{adminUser?.username}</strong>
              {adminUser?.lastLogin && ` · Last session: ${new Date(adminUser.lastLogin).toLocaleString()}`}
            </p>
          </div>
        </div>

        <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
          <div className="space-y-1">
            <label className="text-neutral-300 font-medium">Current Password *</label>
            <div className="relative">
              <input
                type={showCurrentPassword ? 'text' : 'password'}
                required
                placeholder="••••••••••••"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full p-2.5 pr-10 bg-[#181B22] border border-white/10 rounded text-white focus:outline-none focus:border-white transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="absolute right-3 top-2.5 text-neutral-400 hover:text-white transition-colors cursor-pointer p-0.5"
                aria-label={showCurrentPassword ? 'Hide password' : 'Show password'}
              >
                {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-neutral-300 font-medium">New Password (min 8 chars) *</label>
            <div className="relative">
              <input
                type={showNewPassword ? 'text' : 'password'}
                required
                placeholder="••••••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full p-2.5 pr-10 bg-[#181B22] border border-white/10 rounded text-white focus:outline-none focus:border-white transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3 top-2.5 text-neutral-400 hover:text-white transition-colors cursor-pointer p-0.5"
                aria-label={showNewPassword ? 'Hide password' : 'Show password'}
              >
                {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-neutral-300 font-medium">Confirm New Password *</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                required
                placeholder="••••••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full p-2.5 pr-10 bg-[#181B22] border border-white/10 rounded text-white focus:outline-none focus:border-white transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-2.5 text-neutral-400 hover:text-white transition-colors cursor-pointer p-0.5"
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={changingPassword}
            className="px-5 py-2.5 bg-white/10 hover:bg-white/15 text-white font-medium rounded text-xs transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            {changingPassword ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <KeyRound className="w-3.5 h-3.5 text-emerald-400" />}
            <span>Update Admin Password</span>
          </button>
        </form>
      </div>
    </div>
  );
};

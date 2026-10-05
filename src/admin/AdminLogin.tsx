import React, { useState } from 'react';
import { adminApi } from '../services/adminApi';
import { ShieldCheck, Lock, User, ArrowLeft, ArrowRight, KeyRound } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: (user: { username: string }) => void;
  onBackToPublicSite: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onBackToPublicSite }) => {
  const [username, setUsername] = useState('shriyash');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const data = await adminApi.login(username, password);
      onLoginSuccess(data.user);
    } catch (err: any) {
      setError(err.message || 'Invalid username or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090A0D] text-[#EDEDED] flex flex-col justify-center items-center px-4 py-12">
      <div className="max-w-md w-full space-y-6">
        {/* Back Link */}
        <div>
          <button
            onClick={onBackToPublicSite}
            className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Portfolio</span>
          </button>
        </div>

        {/* Card */}
        <div className="bg-[#12141A] border border-white/10 rounded-2xl p-8 space-y-6 shadow-2xl">
          <div className="space-y-2 text-center">
            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-white flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6 text-emerald-400" />
            </div>
            <h1 className="font-display text-2xl font-bold text-white tracking-tight">
              Studio CMS Gate
            </h1>
            <p className="text-xs text-neutral-400">
              Authentication-protected control panel for Shriyash Khot
            </p>
          </div>

          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-xs text-red-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-300">
                Admin Username
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2.5 bg-[#181B22] border border-white/10 rounded-md text-sm text-white focus:outline-none focus:border-white transition-colors"
                  placeholder="Username"
                />
                <User className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-300">
                Admin Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2.5 bg-[#181B22] border border-white/10 rounded-md text-sm text-white focus:outline-none focus:border-white transition-colors"
                  placeholder="••••••••••••"
                />
                <KeyRound className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-white hover:bg-neutral-200 text-[#090A0D] font-semibold text-xs tracking-wider uppercase rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Setup / Access Note for the Owner */}
          <div className="pt-4 border-t border-white/[0.06] text-[11px] text-neutral-400 space-y-1.5 bg-black/20 p-3 rounded-lg border border-white/[0.04]">
            <span className="font-semibold text-neutral-300 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Default Credentials Notice:
            </span>
            <p className="text-neutral-400">
              Default owner credentials: <strong className="text-white">shriyash</strong> /{' '}
              <strong className="text-white">shriyash2026</strong>. You can change your password anytime inside the Settings tab.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

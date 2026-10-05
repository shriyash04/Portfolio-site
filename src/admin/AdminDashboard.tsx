import React, { useState, useEffect } from 'react';
import { adminApi } from '../services/adminApi';
import { ToastContainer, ToastMessage } from './components/Toast';
import { OverviewTab } from './tabs/OverviewTab';
import { ProjectsTab } from './tabs/ProjectsTab';
import { ContentTab } from './tabs/ContentTab';
import { EnquiriesTab } from './tabs/EnquiriesTab';
import { AnalyticsTab } from './tabs/AnalyticsTab';
import { MediaTab } from './tabs/MediaTab';
import { SettingsTab } from './tabs/SettingsTab';
import {
  LayoutDashboard,
  FolderGit2,
  FileText,
  Mail,
  BarChart3,
  Image as ImageIcon,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ShieldCheck,
  Bell,
} from 'lucide-react';

interface AdminDashboardProps {
  user: { username: string };
  onLogout: () => void;
  onViewPublicSite: () => void;
  onContentUpdated?: () => void;
}

type TabType = 'overview' | 'projects' | 'content' | 'enquiries' | 'analytics' | 'media' | 'settings';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  user,
  onLogout,
  onViewPublicSite,
  onContentUpdated,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [newEnquiriesBadge, setNewEnquiriesBadge] = useState<number>(0);

  const addToast = (type: 'success' | 'error', text: string) => {
    const id = `t-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`;
    setToasts((prev) => [...prev, { id, type, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Poll for new enquiries badge
  useEffect(() => {
    const checkBadge = async () => {
      try {
        const res = await adminApi.getEnquiries('New');
        setNewEnquiriesBadge(res.enquiries.length);
      } catch {
        // Ignore
      }
    };
    checkBadge();
    const interval = setInterval(checkBadge, 30000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'content', label: 'Website Content', icon: FileText },
    {
      id: 'enquiries',
      label: 'Enquiries',
      icon: Mail,
      badge: newEnquiriesBadge > 0 ? newEnquiriesBadge : undefined,
    },
    { id: 'analytics', label: 'Visitor Analytics', icon: BarChart3 },
    { id: 'media', label: 'Media Library', icon: ImageIcon },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#090A0D] text-[#EDEDED] flex flex-col md:flex-row antialiased font-sans">
      {/* Toast notifications */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-[#111317] border-b border-white/[0.08] sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-sm text-white">Studio CMS</span>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400">
            {user.username}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="p-1.5 text-neutral-300 hover:text-white"
          >
            {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Sidebar (Desktop + Mobile Drawer) */}
      <aside
        className={`${
          mobileSidebarOpen ? 'block' : 'hidden'
        } md:block md:w-64 bg-[#101217] border-r border-white/[0.08] flex flex-col justify-between shrink-0 z-30 md:sticky md:top-0 md:h-screen`}
      >
        <div className="p-6 space-y-6">
          {/* Studio Brand Lockup */}
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-base font-bold text-white tracking-tight">
                  Shriyash Khot
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>
              <span className="text-[11px] font-mono text-neutral-500 uppercase block">
                Portfolio CMS
              </span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="space-y-1 text-xs">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as TabType);
                    setMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white text-black font-semibold shadow-sm'
                      : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full font-mono ${
                        isActive ? 'bg-black text-white' : 'bg-emerald-400 text-black'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sidebar Actions */}
        <div className="p-4 border-t border-white/[0.08] space-y-2 text-xs">
          <button
            onClick={onViewPublicSite}
            className="w-full flex items-center justify-between px-3 py-2 text-neutral-400 hover:text-white hover:bg-white/[0.04] rounded-md transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Public Site</span>
            </div>
            <span className="text-[10px] font-mono text-neutral-500">Live</span>
          </button>

          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-3 py-2 text-neutral-400 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Tab Area */}
      <main className="flex-1 p-6 sm:p-10 lg:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'overview' && (
            <OverviewTab onNavigateTab={(tab) => setActiveTab(tab as TabType)} />
          )}

          {activeTab === 'projects' && (
            <ProjectsTab onNotify={addToast} />
          )}

          {activeTab === 'content' && (
            <ContentTab
              onNotify={addToast}
              onContentUpdated={onContentUpdated}
            />
          )}

          {activeTab === 'enquiries' && (
            <EnquiriesTab onNotify={addToast} />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsTab onNotify={addToast} />
          )}

          {activeTab === 'media' && (
            <MediaTab onNotify={addToast} />
          )}

          {activeTab === 'settings' && (
            <SettingsTab onNotify={addToast} />
          )}
        </div>
      </main>
    </div>
  );
};

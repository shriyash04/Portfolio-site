import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/adminApi';
import {
  Users,
  Eye,
  FolderGit2,
  Mail,
  ArrowUpRight,
  TrendingUp,
  Clock,
  Sparkles,
  Smartphone,
  Monitor,
  CheckCircle2,
  Calendar,
} from 'lucide-react';

interface OverviewTabProps {
  onNavigateTab: (tab: string) => void;
  onSelectEnquiry?: (enquiryId: string) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({ onNavigateTab }) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOverview = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getOverview();
      setData(res);
    } catch (err: any) {
      setError(err.message || 'Failed to load dashboard metrics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  if (loading) {
    return (
      <div className="p-8 text-center text-xs text-neutral-400">
        Loading real portfolio telemetry...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-8 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-300">
        {error || 'Unable to load metrics'}
      </div>
    );
  }

  const { metrics, recentEnquiries, recentActivity } = data;

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* Top Welcome & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Real visitor activity, client enquiries, and portfolio telemetry.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigateTab('projects')}
            className="px-3.5 py-2 bg-white text-black hover:bg-neutral-200 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span>Manage Projects</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onNavigateTab('enquiries')}
            className="px-3.5 py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-medium rounded-md border border-white/10 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span>View All Enquiries ({metrics.newEnquiriesCount} new)</span>
          </button>
        </div>
      </div>

      {/* Metrics Stat Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Visitors */}
        <div className="p-5 bg-[#12141A] border border-white/[0.06] rounded-xl space-y-2">
          <div className="flex items-center justify-between text-neutral-400">
            <span className="text-[11px] font-mono uppercase tracking-wider">Total Visitors</span>
            <Users className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-white">
            {metrics.totalVisitors.toLocaleString()}
          </div>
          <p className="text-[11px] text-neutral-500">
            {metrics.totalPageViews} total page impressions
          </p>
        </div>

        {/* Visitors Today */}
        <div className="p-5 bg-[#12141A] border border-white/[0.06] rounded-xl space-y-2">
          <div className="flex items-center justify-between text-neutral-400">
            <span className="text-[11px] font-mono uppercase tracking-wider">Visitors Today</span>
            <Calendar className="w-4 h-4 text-blue-400" />
          </div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-white">
            {metrics.visitorsToday}
          </div>
          <p className="text-[11px] text-neutral-500">
            Past 24 hours unique sessions
          </p>
        </div>

        {/* Visitors This Week & Month */}
        <div className="p-5 bg-[#12141A] border border-white/[0.06] rounded-xl space-y-2">
          <div className="flex items-center justify-between text-neutral-400">
            <span className="text-[11px] font-mono uppercase tracking-wider">Past 7 Days / 30 Days</span>
            <TrendingUp className="w-4 h-4 text-purple-400" />
          </div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-white">
            {metrics.visitorsThisWeek}{' '}
            <span className="text-base text-neutral-400 font-normal">/ {metrics.visitorsThisMonth}</span>
          </div>
          <p className="text-[11px] text-neutral-500">
            Rolling engagement metrics
          </p>
        </div>

        {/* Total Project Views & Top Project */}
        <div className="p-5 bg-[#12141A] border border-white/[0.06] rounded-xl space-y-2">
          <div className="flex items-center justify-between text-neutral-400">
            <span className="text-[11px] font-mono uppercase tracking-wider">Project Views</span>
            <FolderGit2 className="w-4 h-4 text-amber-400" />
          </div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-white">
            {metrics.totalProjectViews}
          </div>
          <p className="text-[11px] text-neutral-400 truncate">
            Top: {metrics.mostViewedProject?.title || 'None yet'} ({metrics.mostViewedProject?.views || 0} views)
          </p>
        </div>
      </div>

      {/* Main Grid: Recent Enquiries & Real-Time Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Client Enquiries */}
        <div className="lg:col-span-7 bg-[#12141A] border border-white/[0.06] rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-400" />
              <h3 className="font-display text-base font-bold text-white tracking-tight">
                Recent Client Enquiries
              </h3>
            </div>
            <button
              onClick={() => onNavigateTab('enquiries')}
              className="text-xs text-neutral-400 hover:text-white underline cursor-pointer"
            >
              View all ({metrics.totalEnquiries})
            </button>
          </div>

          {recentEnquiries.length === 0 ? (
            <div className="py-10 text-center text-xs text-neutral-500">
              No client enquiries submitted yet. When prospects complete the contact form, they will appear here instantly.
            </div>
          ) : (
            <div className="space-y-3">
              {recentEnquiries.map((enq: any) => (
                <div
                  key={enq.id}
                  className="p-3.5 bg-black/30 border border-white/[0.04] hover:border-white/[0.1] rounded-lg transition-colors flex items-start justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{enq.fullName}</span>
                      {enq.company && (
                        <span className="text-neutral-400 font-mono">({enq.company})</span>
                      )}
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                          enq.status === 'New'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-white/10 text-neutral-300'
                        }`}
                      >
                        {enq.status}
                      </span>
                    </div>
                    <p className="text-neutral-400 line-clamp-1">{enq.projectSummary}</p>
                    <div className="text-[11px] text-neutral-500 font-mono flex items-center gap-3">
                      <span>{enq.email}</span>
                      <span>·</span>
                      <span>{new Date(enq.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onNavigateTab('enquiries')}
                    className="px-2.5 py-1 bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white rounded text-[11px] shrink-0"
                  >
                    Details
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Real-time Activity Stream */}
        <div className="lg:col-span-5 bg-[#12141A] border border-white/[0.06] rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-400" />
              <h3 className="font-display text-base font-bold text-white tracking-tight">
                Live Visitor Activity
              </h3>
            </div>
            <button
              onClick={() => onNavigateTab('analytics')}
              className="text-xs text-neutral-400 hover:text-white underline cursor-pointer"
            >
              Full Analytics
            </button>
          </div>

          {recentActivity.length === 0 ? (
            <div className="py-10 text-center text-xs text-neutral-500">
              No visitor events recorded yet. Browse the public portfolio to populate real visitor telemetry!
            </div>
          ) : (
            <div className="space-y-2.5 text-xs">
              {recentActivity.map((act: any) => (
                <div
                  key={act.id}
                  className="p-2.5 bg-black/20 rounded-md border border-white/[0.03] flex items-center justify-between gap-2"
                >
                  <div className="truncate">
                    <span className="font-mono text-neutral-300 block truncate">
                      {act.path}
                    </span>
                    <span className="text-[10px] text-neutral-500 flex items-center gap-2">
                      <span>{act.device}</span>
                      <span>·</span>
                      <span>{new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </span>
                  </div>
                  {act.projectId && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-400/10 text-amber-300 shrink-0">
                      Project
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

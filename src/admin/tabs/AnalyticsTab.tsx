import React, { useState, useEffect } from 'react';
import { adminApi } from '../../services/adminApi';
import {
  Users,
  Eye,
  Smartphone,
  Monitor,
  Tablet,
  Globe,
  TrendingUp,
  Link,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';

interface AnalyticsTabProps {
  onNotify: (type: 'success' | 'error', text: string) => void;
}

export const AnalyticsTab: React.FC<AnalyticsTabProps> = ({ onNotify }) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getAnalytics();
      setData(res);
    } catch (err: any) {
      onNotify('error', err.message || 'Failed to fetch analytics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (loading) {
    return <div className="py-12 text-center text-xs text-neutral-400">Loading analytics...</div>;
  }

  if (!data) {
    return <div className="py-12 text-center text-xs text-neutral-400">No analytics data available.</div>;
  }

  const { totalVisitors, totalPageViews, viewsByPage, viewsByProject, deviceCounts, referrers, dailyTimeline } = data;

  const totalDeviceEvents = (deviceCounts.Desktop || 0) + (deviceCounts.Mobile || 0) + (deviceCounts.Tablet || 0) || 1;
  const desktopPct = Math.round(((deviceCounts.Desktop || 0) / totalDeviceEvents) * 100);
  const mobilePct = Math.round(((deviceCounts.Mobile || 0) / totalDeviceEvents) * 100);
  const tabletPct = Math.round(((deviceCounts.Tablet || 0) / totalDeviceEvents) * 100);

  // Find max daily count for timeline normalization
  const maxDayCount = Math.max(...dailyTimeline.map((d: any) => Math.max(d.visitors, d.pageviews)), 1);

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <h1 className="font-display text-2xl font-bold text-white tracking-tight">
            Visitor Analytics & Telemetry
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Real visitor activity collected through privacy-respecting anonymous sessions. Zero fake metrics.
          </p>
        </div>

        <button
          onClick={fetchAnalytics}
          className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 text-white text-xs rounded-md border border-white/10 transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-[#12141A] border border-white/[0.06] rounded-xl space-y-1">
          <span className="text-[11px] font-mono uppercase text-neutral-400">Total Unique Visitors</span>
          <div className="font-display text-2xl sm:text-3xl font-bold text-white">
            {totalVisitors.toLocaleString()}
          </div>
          <span className="text-[11px] text-neutral-500 font-mono">Real unique visitor IDs</span>
        </div>

        <div className="p-5 bg-[#12141A] border border-white/[0.06] rounded-xl space-y-1">
          <span className="text-[11px] font-mono uppercase text-neutral-400">Total Page Impressions</span>
          <div className="font-display text-2xl sm:text-3xl font-bold text-white">
            {totalPageViews.toLocaleString()}
          </div>
          <span className="text-[11px] text-neutral-500 font-mono">Aggregated views</span>
        </div>

        <div className="p-5 bg-[#12141A] border border-white/[0.06] rounded-xl space-y-1">
          <span className="text-[11px] font-mono uppercase text-neutral-400">Device Breakdown</span>
          <div className="font-display text-2xl font-bold text-white">
            {desktopPct}% <span className="text-xs text-neutral-400 font-sans font-normal">Desktop</span>
          </div>
          <span className="text-[11px] text-neutral-500 font-mono">
            {mobilePct}% Mobile · {tabletPct}% Tablet
          </span>
        </div>

        <div className="p-5 bg-[#12141A] border border-white/[0.06] rounded-xl space-y-1">
          <span className="text-[11px] font-mono uppercase text-neutral-400">Top Referring Source</span>
          <div className="font-display text-xl font-bold text-white truncate">
            {Object.keys(referrers)[0] || 'Direct Traffic'}
          </div>
          <span className="text-[11px] text-neutral-500 font-mono">
            {Object.keys(referrers).length} distinct channels
          </span>
        </div>
      </div>

      {/* 14-Day Timeline Bar Visualization */}
      <div className="p-6 bg-[#12141A] border border-white/10 rounded-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <h3 className="font-display text-base font-bold text-white tracking-tight">
              Daily Visitor Activity (Last 14 Days)
            </h3>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-neutral-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400" />
              <span>Unique Visitors</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-purple-400/40" />
              <span>Page Impressions</span>
            </div>
          </div>
        </div>

        {dailyTimeline.length === 0 ? (
          <div className="py-8 text-center text-xs text-neutral-500">No timeline data available.</div>
        ) : (
          <div className="pt-6 space-y-2">
            <div className="h-44 flex items-end justify-between gap-1 sm:gap-2 px-2 border-b border-white/10 pb-2">
              {dailyTimeline.map((item: any) => {
                const visitorHeight = Math.max((item.visitors / maxDayCount) * 100, 4);
                const pageviewHeight = Math.max((item.pageviews / maxDayCount) * 100, 4);
                const dayLabel = new Date(item.date).toLocaleDateString([], { month: 'numeric', day: 'numeric' });

                return (
                  <div key={item.date} className="flex-1 flex flex-col items-center gap-1 group relative h-full justify-end">
                    {/* Tooltip on hover */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-10 bg-black border border-white/20 px-2 py-1 rounded text-[10px] text-white pointer-events-none whitespace-nowrap z-20 shadow-xl">
                      {item.date}: {item.visitors} visitors · {item.pageviews} views
                    </div>

                    <div className="w-full flex items-end justify-center gap-0.5 sm:gap-1 h-32">
                      <div
                        style={{ height: `${visitorHeight}%` }}
                        className="w-1.5 sm:w-3 bg-emerald-400 rounded-t-sm transition-all"
                      />
                      <div
                        style={{ height: `${pageviewHeight}%` }}
                        className="w-1.5 sm:w-3 bg-purple-400/40 rounded-t-sm transition-all"
                      />
                    </div>
                    <span className="text-[9px] font-mono text-neutral-500 block truncate">
                      {dayLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Split Grid: Pages & Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Most Visited Pages */}
        <div className="p-6 bg-[#12141A] border border-white/10 rounded-xl space-y-4">
          <h3 className="font-display text-base font-bold text-white tracking-tight">
            Most Visited Pages
          </h3>
          {Object.keys(viewsByPage).length === 0 ? (
            <p className="text-xs text-neutral-500 py-4">No page views recorded yet.</p>
          ) : (
            <div className="space-y-2 text-xs">
              {Object.entries(viewsByPage)
                .sort(([, a], [, b]) => (b as number) - (a as number))
                .slice(0, 7)
                .map(([path, count]) => (
                  <div
                    key={path}
                    className="p-2.5 bg-black/20 rounded-md border border-white/[0.04] flex items-center justify-between"
                  >
                    <span className="font-mono text-neutral-300 truncate max-w-xs">{path}</span>
                    <span className="font-mono text-white font-semibold">{count as number} views</span>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Most Viewed Projects */}
        <div className="p-6 bg-[#12141A] border border-white/10 rounded-xl space-y-4">
          <h3 className="font-display text-base font-bold text-white tracking-tight">
            Project Engagement Breakdown
          </h3>
          {Object.keys(viewsByProject).length === 0 ? (
            <p className="text-xs text-neutral-500 py-4">No project views recorded yet.</p>
          ) : (
            <div className="space-y-2 text-xs">
              {Object.entries(viewsByProject)
                .sort(([, a], [, b]) => (b as number) - (a as number))
                .map(([title, count]) => (
                  <div
                    key={title}
                    className="p-2.5 bg-black/20 rounded-md border border-white/[0.04] flex items-center justify-between"
                  >
                    <span className="font-medium text-white truncate max-w-xs">{title}</span>
                    <span className="font-mono text-amber-400 font-semibold">{count as number} views</span>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="p-4 bg-black/20 border border-white/[0.05] rounded-xl flex items-center gap-3 text-xs text-neutral-400">
        <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
        <p>
          <strong>Privacy Compliance:</strong> All telemetry data is stored locally within this application's server. No IP addresses are harvested, and no third-party telemetry cookies are placed on visitor devices.
        </p>
      </div>
    </div>
  );
};

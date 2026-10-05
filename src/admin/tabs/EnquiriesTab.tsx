import React, { useState, useEffect } from 'react';
import { adminApi } from '../../services/adminApi';
import { ConfirmModal } from '../components/ConfirmModal';
import {
  Mail,
  MessageSquare,
  Search,
  Filter,
  Trash2,
  Archive,
  ExternalLink,
  Clock,
  Building,
  DollarSign,
  Calendar,
  X,
  CheckCircle2,
} from 'lucide-react';

interface EnquiriesTabProps {
  onNotify: (type: 'success' | 'error', text: string) => void;
}

const STATUSES = ['All', 'New', 'Contacted', 'In Progress', 'Completed', 'Archived'] as const;

export const EnquiriesTab: React.FC<EnquiriesTabProps> = ({ onNotify }) => {
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState<any | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [internalNotes, setInternalNotes] = useState('');

  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getEnquiries(statusFilter, search);
      setEnquiries(res.enquiries);
    } catch (err: any) {
      onNotify('error', err.message || 'Failed to load enquiries');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [statusFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchEnquiries();
  };

  const handleUpdateStatus = async (id: string, newStatus: string, notes?: string) => {
    try {
      const res = await adminApi.updateEnquiryStatus(id, newStatus, notes);
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status: newStatus, notes: notes ?? e.notes } : e))
      );
      if (selectedEnquiry && selectedEnquiry.id === id) {
        setSelectedEnquiry({ ...selectedEnquiry, status: newStatus, notes: notes ?? selectedEnquiry.notes });
      }
      onNotify('success', `Status updated to ${newStatus}`);
    } catch (err: any) {
      onNotify('error', 'Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminApi.deleteEnquiry(deleteId);
      onNotify('success', 'Enquiry removed');
      if (selectedEnquiry?.id === deleteId) setSelectedEnquiry(null);
      setDeleteId(null);
      fetchEnquiries();
    } catch (err: any) {
      onNotify('error', err.message || 'Failed to delete');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <h1 className="font-display text-2xl font-bold text-white tracking-tight">
            Client Enquiries & Leads
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Real inbound commercial inquiries from prospective clients through the portfolio contact form.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <form onSubmit={handleSearchSubmit} className="relative">
          <input
            type="text"
            placeholder="Search by name, company, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 pr-3 py-1.5 bg-[#12141A] border border-white/10 rounded-md text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white w-64"
          />
          <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-2.5 top-2.5" />
        </form>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {STATUSES.map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                statusFilter === st
                  ? 'bg-white text-black font-semibold'
                  : 'bg-white/5 text-neutral-400 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="py-12 text-center text-xs text-neutral-400">Loading enquiries...</div>
      ) : enquiries.length === 0 ? (
        <div className="p-12 text-center bg-[#12141A] rounded-xl border border-white/10 text-xs text-neutral-400 space-y-2">
          <Mail className="w-6 h-6 text-neutral-600 mx-auto" />
          <p>No enquiries found for this filter.</p>
        </div>
      ) : (
        <div className="bg-[#12141A] border border-white/10 rounded-xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#161820] border-b border-white/10 text-neutral-400 font-mono uppercase text-[10px]">
                <tr>
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4">Project Type</th>
                  <th className="py-3 px-4">Budget / Timeline</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05] text-neutral-300">
                {enquiries.map((enq) => (
                  <tr
                    key={enq.id}
                    onClick={() => {
                      setSelectedEnquiry(enq);
                      setInternalNotes(enq.notes || '');
                    }}
                    className="hover:bg-white/[0.03] transition-colors cursor-pointer"
                  >
                    <td className="py-3 px-4">
                      <div>
                        <span className="font-semibold text-white block text-sm">
                          {enq.fullName}
                        </span>
                        <span className="text-[11px] text-neutral-400 font-mono">
                          {enq.email} {enq.company ? `· ${enq.company}` : ''}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-4 font-mono text-[11px] text-neutral-300">
                      {enq.serviceType}
                    </td>

                    <td className="py-3 px-4 font-mono text-[11px] text-neutral-400">
                      {enq.budgetRange}
                      <span className="block text-[10px] text-neutral-500">{enq.timeline}</span>
                    </td>

                    <td className="py-3 px-4 font-mono text-[11px] text-neutral-400">
                      {new Date(enq.createdAt).toLocaleDateString()}
                    </td>

                    <td className="py-3 px-4">
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                          enq.status === 'New'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : enq.status === 'Contacted'
                            ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                            : enq.status === 'In Progress'
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                            : enq.status === 'Completed'
                            ? 'bg-neutral-500/20 text-neutral-300 border border-neutral-500/30'
                            : 'bg-neutral-800 text-neutral-500 border border-neutral-700'
                        }`}
                      >
                        {enq.status}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                        <select
                          value={enq.status}
                          onChange={(e) => handleUpdateStatus(enq.id, e.target.value)}
                          className="bg-[#181B22] border border-white/10 rounded px-2 py-1 text-[11px] text-white focus:outline-none"
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                          <option value="Archived">Archived</option>
                        </select>
                        <button
                          onClick={() => setDeleteId(enq.id)}
                          className="p-1 text-neutral-500 hover:text-red-400 transition-colors"
                          title="Delete enquiry"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Enquiry Detail Drawer / Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="bg-[#14171E] border border-white/10 rounded-2xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-start justify-between pb-4 border-b border-white/10">
              <div>
                <span className="text-[11px] font-mono text-neutral-500 block uppercase">
                  Enquiry Details
                </span>
                <h3 className="font-display text-xl font-bold text-white tracking-tight">
                  {selectedEnquiry.fullName}
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  {selectedEnquiry.email} {selectedEnquiry.company ? `· ${selectedEnquiry.company}` : ''}
                </p>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="text-neutral-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Meta */}
            <div className="grid grid-cols-2 gap-3 text-xs p-3 bg-black/30 rounded-lg border border-white/[0.04]">
              <div>
                <span className="text-neutral-500 block text-[10px] font-mono">PROJECT TYPE</span>
                <span className="text-white font-medium">{selectedEnquiry.serviceType}</span>
              </div>
              <div>
                <span className="text-neutral-500 block text-[10px] font-mono">TIMELINE</span>
                <span className="text-white font-medium">{selectedEnquiry.timeline}</span>
              </div>
              <div>
                <span className="text-neutral-500 block text-[10px] font-mono">BUDGET RANGE</span>
                <span className="text-white font-medium">{selectedEnquiry.budgetRange}</span>
              </div>
              <div>
                <span className="text-neutral-500 block text-[10px] font-mono">RECEIVED AT</span>
                <span className="text-white font-medium">
                  {new Date(selectedEnquiry.createdAt).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Project Summary Message */}
            <div className="space-y-1.5 text-xs">
              <span className="text-neutral-400 font-medium block">Client Message / Project Goals:</span>
              <div className="p-3.5 bg-[#181B22] border border-white/10 rounded-lg text-neutral-200 leading-relaxed whitespace-pre-wrap">
                {selectedEnquiry.projectSummary}
              </div>
            </div>

            {/* Status & Internal Notes */}
            <div className="space-y-3 text-xs pt-2 border-t border-white/10">
              <div className="flex items-center justify-between">
                <label className="text-neutral-300 font-medium">Status Workflow:</label>
                <select
                  value={selectedEnquiry.status}
                  onChange={(e) => handleUpdateStatus(selectedEnquiry.id, e.target.value, internalNotes)}
                  className="bg-[#181B22] border border-white/10 rounded px-2.5 py-1 text-xs text-white"
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-neutral-400 text-[11px] block">Owner Notes / Meeting Log:</label>
                <textarea
                  rows={2}
                  placeholder="Record private scoping notes, call date, agreed next steps..."
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  className="w-full p-2 bg-[#181B22] border border-white/10 rounded text-xs text-white"
                />
                <button
                  type="button"
                  onClick={() => handleUpdateStatus(selectedEnquiry.id, selectedEnquiry.status, internalNotes)}
                  className="text-[11px] text-neutral-400 hover:text-white underline"
                >
                  Save Notes
                </button>
              </div>
            </div>

            {/* Quick Outbound Actions */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${selectedEnquiry.email}?subject=RE:%20Project%20Enquiry%20from%20Shriyash%20Khot%20Studio`}
                  className="px-3.5 py-2 bg-white text-black font-semibold rounded hover:bg-neutral-200 transition-colors flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Reply via Email</span>
                </a>

                {selectedEnquiry.phone && (
                  <a
                    href={`https://wa.me/${selectedEnquiry.phone.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded hover:bg-emerald-500/20 transition-colors flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>

              <button
                onClick={() => setDeleteId(selectedEnquiry.id)}
                className="text-red-400 hover:text-red-300 p-2"
                title="Delete enquiry"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      <ConfirmModal
        isOpen={Boolean(deleteId)}
        title="Delete Enquiry"
        message="Are you sure you want to delete this enquiry record?"
        confirmLabel="Delete Record"
        isDestructive
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};

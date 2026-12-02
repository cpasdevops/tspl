import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Download, Eye, Search, Trash2, X } from 'lucide-react';
import {
  deleteDocument,
  getAllEnquiriesForStaff,
  updateEnquiryStatus,
} from '../../services/cmsService';
import { useAuth } from '../../context/AuthContext';
import type { Enquiry, EnquiryStatus } from '../../types/cms';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';

const STATUS_OPTIONS: { value: EnquiryStatus; label: string }[] = [
  { value: 'new', label: 'New' },
  { value: 'in_review', label: 'In Review' },
  { value: 'quoted', label: 'Quoted' },
  { value: 'closed', label: 'Closed' },
];

export const AdminEnquiriesPage: React.FC = () => {
  const { isAdmin } = useAuth();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [active, setActive] = useState<Enquiry | null>(null);
  const [statusDraft, setStatusDraft] = useState<EnquiryStatus>('new');
  const [notesDraft, setNotesDraft] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Enquiry | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      setEnquiries(await getAllEnquiriesForStaff());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load enquiries.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enquiries.filter((e) => {
      if (statusFilter !== 'all' && e.status !== statusFilter) return false;
      if (!q) return true;
      return (
        e.fullName.toLowerCase().includes(q) ||
        (e.company || '').toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.subject.toLowerCase().includes(q) ||
        (e.productTitle || '').toLowerCase().includes(q)
      );
    });
  }, [enquiries, search, statusFilter]);

  const openDetail = (enq: Enquiry) => {
    setActive(enq);
    setStatusDraft(enq.status);
    setNotesDraft(enq.notes || '');
    setError(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!active) return;
    setSaving(true);
    try {
      await updateEnquiryStatus(active.id, statusDraft, notesDraft);
      setActive(null);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteDocument('enquiries', deleteTarget.id);
      setDeleteTarget(null);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setDeleting(false);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Date',
      'Full Name',
      'Company',
      'Email',
      'Phone',
      'Product',
      'Subject',
      'Status',
      'Notes',
      'Message',
    ];
    const escapeCell = (val: string) => `"${(val || '').replace(/"/g, '""')}"`;
    const rows = filtered.map((e) =>
      [
        (e.createdAt || '').slice(0, 10),
        e.fullName,
        e.company || '',
        e.email,
        e.phone,
        e.productTitle || '',
        e.subject,
        e.status,
        e.notes || '',
        e.message,
      ]
        .map(escapeCell)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tspl-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#0B2A4A]">
            Customer Enquiries &amp; RFQs
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Track incoming quotations, update pipeline status, record engineering notes, and export
            CSV reports.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          disabled={filtered.length === 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0B2A4A] hover:bg-[#133B66] text-white text-xs font-semibold rounded-md disabled:opacity-50 whitespace-nowrap cursor-pointer"
        >
          <Download className="w-4 h-4 text-[#F28C28]" />
          Export CSV ({filtered.length})
        </button>
      </div>

      {error && (
        <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md">
          {error}
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative max-w-sm w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, company, email, product..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md">
            {[{ value: 'all', label: 'All' }, ...STATUS_OPTIONS].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setStatusFilter(opt.value)}
                className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  statusFilter === opt.value
                    ? 'bg-white text-[#0B2A4A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B2A4A]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="p-8 text-sm text-slate-500">Loading enquiries...</div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No enquiries match your current search/filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-3 px-5 font-semibold">Date</th>
                  <th className="py-3 px-5 font-semibold">Contact</th>
                  <th className="py-3 px-5 font-semibold">Subject &amp; Product</th>
                  <th className="py-3 px-5 font-semibold">Status</th>
                  <th className="py-3 px-5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {filtered.map((enq) => (
                  <tr key={enq.id} className="hover:bg-slate-50/80">
                    <td className="py-3.5 px-5 font-mono text-slate-500 whitespace-nowrap tabular-nums">
                      {(enq.createdAt || '').slice(0, 10) || enq.monthKey}
                    </td>
                    <td className="py-3.5 px-5">
                      <div className="font-semibold text-[#0B2A4A]">{enq.fullName}</div>
                      <div className="text-slate-500">
                        {enq.company ? `${enq.company} · ` : ''}
                        {enq.email}
                      </div>
                    </td>
                    <td className="py-3.5 px-5 max-w-sm">
                      <div className="font-medium text-slate-800 truncate">{enq.subject}</div>
                      {enq.productTitle && (
                        <div className="text-slate-500 truncate">{enq.productTitle}</div>
                      )}
                    </td>
                    <td className="py-3.5 px-5 font-semibold capitalize text-[#0B2A4A] whitespace-nowrap">
                      {enq.status.replace('_', ' ')}
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-2">
                      <button
                        type="button"
                        onClick={() => openDetail(enq)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 font-semibold text-[#0B2A4A] bg-slate-100 hover:bg-slate-200 rounded cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Review
                      </button>
                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(enq)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 font-semibold text-red-700 bg-red-50 hover:bg-red-100 rounded cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Enquiry Review Modal */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-xl bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-[#0B2A4A] text-white">
              <div>
                <h2 className="font-display text-base font-bold">{active.subject}</h2>
                <p className="text-xs text-slate-300">
                  {active.fullName}
                  {active.company ? ` · ${active.company}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="p-1 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3 p-4 bg-slate-50 border border-slate-200 rounded-md text-xs">
                <div>
                  <span className="text-slate-500">Email:</span>{' '}
                  <strong className="text-slate-800">{active.email}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Phone:</span>{' '}
                  <strong className="text-slate-800 tabular-nums">{active.phone}</strong>
                </div>
                {active.productTitle && (
                  <div className="col-span-2">
                    <span className="text-slate-500">Product:</span>{' '}
                    <strong className="text-[#0B2A4A]">{active.productTitle}</strong>
                  </div>
                )}
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-700 mb-1">Customer Message</div>
                <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-md p-3.5 leading-relaxed whitespace-pre-line">
                  {active.message}
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Pipeline Status
                </label>
                <select
                  value={statusDraft}
                  onChange={(e) => setStatusDraft(e.target.value as EnquiryStatus)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Internal Sales / Engineering Notes
                </label>
                <textarea
                  rows={3}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Quote reference number, DFM review notes, follow-up dates..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-md cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 text-xs font-semibold text-white bg-[#F28C28] hover:bg-[#D97516] rounded-md cursor-pointer"
                >
                  {saving ? 'Updating...' : 'Save Status & Notes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Enquiry"
        message={`Delete enquiry from ${deleteTarget?.fullName}?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleDelete()}
      />
    </div>
  );
};

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ExternalLink, Eye, Search, Trash2, X } from 'lucide-react';
import {
  deleteDocument,
  getAllJobApplicationsForStaff,
  updateJobApplicationStatus,
} from '../../services/cmsService';
import { useAuth } from '../../context/AuthContext';
import type { ApplicationStatus, JobApplication } from '../../types/cms';
import { AdminCrudManager } from './AdminCrudManager';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';

const APP_STATUSES: ApplicationStatus[] = [
  'received',
  'shortlisted',
  'interview',
  'hired',
  'rejected',
];

export const AdminCareersPage: React.FC = () => {
  const { isAdmin } = useAuth();
  const [tab, setTab] = useState<'jobs' | 'applications'>('jobs');
  const [apps, setApps] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [active, setActive] = useState<JobApplication | null>(null);
  const [statusDraft, setStatusDraft] = useState<ApplicationStatus>('received');
  const [notesDraft, setNotesDraft] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<JobApplication | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadApps = useCallback(async () => {
    setLoading(true);
    try {
      setApps(await getAllJobApplicationsForStaff());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (tab === 'applications') {
      void loadApps();
    }
  }, [tab, loadApps]);

  const filteredApps = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return apps;
    return apps.filter(
      (a) =>
        a.fullName.toLowerCase().includes(q) ||
        a.jobTitle.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q)
    );
  }, [apps, search]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!active) return;
    setSaving(true);
    try {
      await updateJobApplicationStatus(active.id, statusDraft, notesDraft);
      setActive(null);
      await loadApps();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteDocument('jobApplications', deleteTarget.id);
      setDeleteTarget(null);
      await loadApps();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
        <button
          type="button"
          onClick={() => setTab('jobs')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
            tab === 'jobs' ? 'bg-white text-[#0B2A4A] shadow-sm' : 'text-slate-600'
          }`}
        >
          Job Openings
        </button>
        <button
          type="button"
          onClick={() => setTab('applications')}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
            tab === 'applications' ? 'bg-white text-[#0B2A4A] shadow-sm' : 'text-slate-600'
          }`}
        >
          Candidate Applications
        </button>
      </div>

      {tab === 'jobs' ? (
        <AdminCrudManager moduleKey="jobs" />
      ) : (
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between gap-4">
            <div className="relative max-w-sm w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search candidates or job titles..."
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>
            <span className="text-xs text-slate-500 tabular-nums">{filteredApps.length} total</span>
          </div>

          {loading ? (
            <div className="p-8 text-sm text-slate-500">Loading applications...</div>
          ) : filteredApps.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              No candidate applications received yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-3 px-5 font-semibold">Date</th>
                    <th className="py-3 px-5 font-semibold">Candidate</th>
                    <th className="py-3 px-5 font-semibold">Position</th>
                    <th className="py-3 px-5 font-semibold">Resume</th>
                    <th className="py-3 px-5 font-semibold">Status</th>
                    <th className="py-3 px-5 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs">
                  {filteredApps.map((app) => (
                    <tr key={app.id} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-5 font-mono text-slate-500 tabular-nums whitespace-nowrap">
                        {(app.createdAt || '').slice(0, 10) || '—'}
                      </td>
                      <td className="py-3.5 px-5">
                        <div className="font-semibold text-[#0B2A4A]">{app.fullName}</div>
                        <div className="text-slate-500">
                          {app.email} · {app.phone}
                        </div>
                      </td>
                      <td className="py-3.5 px-5 font-medium text-slate-700">{app.jobTitle}</td>
                      <td className="py-3.5 px-5">
                        <a
                          href={app.resumeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#F28C28] font-semibold hover:underline"
                        >
                          <span>{app.resumeFileName || 'View Resume'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                      <td className="py-3.5 px-5 font-semibold capitalize text-[#0B2A4A]">
                        {app.status}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-2">
                        <button
                          type="button"
                          onClick={() => {
                            setActive(app);
                            setStatusDraft(app.status);
                            setNotesDraft(app.notes || '');
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 font-semibold text-[#0B2A4A] bg-slate-100 hover:bg-slate-200 rounded cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Review
                        </button>
                        {isAdmin && (
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(app)}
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
      )}

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-[#0B2A4A] text-white">
              <div>
                <h2 className="font-display text-base font-bold">{active.fullName}</h2>
                <p className="text-xs text-slate-300">{active.jobTitle}</p>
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
              {active.coverLetter && (
                <div>
                  <div className="text-xs font-semibold text-slate-700 mb-1">Cover Note</div>
                  <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 p-3 rounded leading-relaxed">
                    {active.coverLetter}
                  </p>
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Application Stage
                </label>
                <select
                  value={statusDraft}
                  onChange={(e) => setStatusDraft(e.target.value as ApplicationStatus)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white capitalize"
                >
                  {APP_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">HR Notes</label>
                <textarea
                  rows={3}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-md cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 text-xs font-semibold text-white bg-[#0B2A4A] rounded-md cursor-pointer"
                >
                  {saving ? 'Saving...' : 'Update Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Application"
        message={`Delete candidate application from ${deleteTarget?.fullName}?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleDelete()}
      />
    </div>
  );
};

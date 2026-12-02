import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { CheckCircle2, Search, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getAllUsersForAdmin, updateUserRole } from '../../services/cmsService';
import type { UserProfile, UserRole } from '../../types/cms';

export const AdminUsersPage: React.FC = () => {
  const { user, isAdmin } = useAuth();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [updatingUid, setUpdatingUid] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setUsers(await getAllUsersForAdmin());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load users.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAdmin) void loadUsers();
  }, [isAdmin, loadUsers]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.displayName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q)
    );
  }, [users, search]);

  if (!isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  const handleRoleChange = async (target: UserProfile, nextRole: UserRole) => {
    setUpdatingUid(target.uid);
    setError(null);
    setFeedback(null);
    try {
      await updateUserRole(target.uid, nextRole);
      setFeedback(`Updated ${target.email} role to ${nextRole}.`);
      await loadUsers();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Role update failed.');
    } finally {
      setUpdatingUid(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-[#0B2A4A]">Users &amp; Roles</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Assign Admin, Editor, or Customer User access levels. Only Administrators can modify
          roles.
        </p>
      </div>

      {feedback && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-md flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md">
          {error}
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users by name, email, or role..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-md"
            />
          </div>
          <span className="text-xs text-slate-500 tabular-nums">{filtered.length} accounts</span>
        </div>

        {loading ? (
          <div className="p-8 text-sm text-slate-500">Loading registered accounts...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-3 px-5 font-semibold">User</th>
                  <th className="py-3 px-5 font-semibold">Company</th>
                  <th className="py-3 px-5 font-semibold">Role</th>
                  <th className="py-3 px-5 font-semibold text-right">Change Access</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {filtered.map((u) => {
                  const isSelf = u.uid === user?.uid;
                  return (
                    <tr key={u.uid} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-5">
                        <div className="font-semibold text-[#0B2A4A] flex items-center gap-1.5">
                          <span>{u.displayName}</span>
                          {u.role === 'admin' && (
                            <ShieldCheck className="w-3.5 h-3.5 text-[#F28C28]" />
                          )}
                        </div>
                        <div className="text-slate-500">{u.email}</div>
                      </td>
                      <td className="py-3.5 px-5 text-slate-600">{u.company || '—'}</td>
                      <td className="py-3.5 px-5 font-semibold capitalize text-[#0B2A4A]">
                        {u.role}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <select
                          disabled={isSelf || updatingUid === u.uid}
                          value={u.role}
                          onChange={(e) => void handleRoleChange(u, e.target.value as UserRole)}
                          className="px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white disabled:opacity-50"
                        >
                          <option value="user">User (Customer)</option>
                          <option value="editor">Editor (CMS Staff)</option>
                          <option value="admin">Admin (Full Control)</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

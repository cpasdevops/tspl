import React, { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Download, LogOut, Mail, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getUserEnquiries } from '../services/cmsService';
import type { Enquiry } from '../types/cms';
import { SeoHead } from '../components/common/SeoHead';

const STATUS_LABELS: Record<Enquiry['status'], { label: string; tone: string }> = {
  new: { label: 'Submitted', tone: 'text-[#0B2A4A]' },
  in_review: { label: 'Engineering Review', tone: 'text-amber-700' },
  quoted: { label: 'Quotation Sent', tone: 'text-emerald-700' },
  closed: { label: 'Closed', tone: 'text-slate-500' },
};

export const AccountPage: React.FC = () => {
  const { user, profile, role, isStaff, loading, logout } = useAuth();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(true);

  useEffect(() => {
    if (!user) return;
    setLoadingEnquiries(true);
    void getUserEnquiries(user.uid)
      .then(setEnquiries)
      .catch(() => setEnquiries([]))
      .finally(() => setLoadingEnquiries(false));
  }, [user]);

  if (loading) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 py-20 text-sm text-slate-500">
        Loading account...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login?redirect=/account" replace />;
  }

  return (
    <div className="bg-[#F7F9FC] min-h-[75vh] py-12">
      <SeoHead
        title="My Account & Enquiries | TSPL"
        description="Manage your TSPL customer account, view submitted quotation enquiries, and access protected technical downloads."
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        {/* Header Card */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-md bg-[#0B2A4A] text-white flex items-center justify-center shrink-0">
              <User className="w-7 h-7 text-[#F28C28]" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-extrabold text-[#0B2A4A]">
                {profile?.displayName || user.displayName || 'TSPL Partner'}
              </h1>
              <div className="text-xs text-slate-500 mt-0.5">
                <span>{user.email}</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span className="font-semibold text-[#0B2A4A] capitalize">Role: {role}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isStaff && (
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0B2A4A] hover:bg-[#133B66] text-white text-xs font-semibold rounded-md transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-[#F28C28]" />
                Open Admin CMS
              </Link>
            )}
            <Link
              to="/downloads"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F28C28] hover:bg-[#D97516] text-white text-xs font-semibold rounded-md transition-colors"
            >
              <Download className="w-4 h-4" />
              Protected Downloads
            </Link>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-md transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* User Enquiries Table */}
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B2A4A]">
                My Submitted Enquiries
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Live status updates on quotations and technical requests submitted while signed in.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0B2A4A] text-white text-xs font-semibold rounded-md hover:bg-[#133B66] whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#F28C28]" />
              New Enquiry
            </Link>
          </div>

          {loadingEnquiries ? (
            <div className="p-8 text-sm text-slate-500">Loading your enquiries...</div>
          ) : enquiries.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-sm text-slate-600 mb-4">
                You have not submitted any enquiries while signed in yet.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center px-4 py-2 text-xs font-semibold bg-[#F28C28] text-white rounded-md"
              >
                Submit Your First Enquiry
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-3 px-6 font-semibold">Date</th>
                    <th className="py-3 px-6 font-semibold">Subject / Product</th>
                    <th className="py-3 px-6 font-semibold">Message</th>
                    <th className="py-3 px-6 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {enquiries.map((enq) => {
                    const meta = STATUS_LABELS[enq.status] || STATUS_LABELS.new;
                    return (
                      <tr key={enq.id} className="hover:bg-slate-50/70">
                        <td className="py-4 px-6 text-xs text-slate-500 font-mono whitespace-nowrap tabular-nums">
                          {(enq.createdAt || '').slice(0, 10) || enq.monthKey}
                        </td>
                        <td className="py-4 px-6">
                          <div className="font-semibold text-[#0B2A4A]">{enq.subject}</div>
                          {enq.productTitle && (
                            <div className="text-xs text-slate-500 mt-0.5">{enq.productTitle}</div>
                          )}
                        </td>
                        <td className="py-4 px-6 text-xs text-slate-600 max-w-md">
                          <p className="line-clamp-2">{enq.message}</p>
                        </td>
                        <td className="py-4 px-6 whitespace-nowrap">
                          <span className={`text-xs font-semibold ${meta.tone}`}>{meta.label}</span>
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
    </div>
  );
};

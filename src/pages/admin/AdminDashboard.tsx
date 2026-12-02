import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, CheckCircle2, Database, Loader2, RefreshCw } from 'lucide-react';
import {
  getAllEnquiriesForStaff,
  getAllJobApplicationsForStaff,
  seedAllCollectionsToFirestore,
} from '../../services/cmsService';
import { useSiteData } from '../../context/SiteDataContext';
import type { Enquiry, JobApplication } from '../../types/cms';

export const AdminDashboard: React.FC = () => {
  const { products, jobs, refreshSiteData } = useSiteData();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadMetrics = async () => {
    setLoading(true);
    setError(null);
    try {
      const [enqData, appData] = await Promise.all([
        getAllEnquiriesForStaff(),
        getAllJobApplicationsForStaff(),
      ]);
      setEnquiries(enqData);
      setApplications(appData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load dashboard metrics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadMetrics();
  }, []);

  const handleSeedDemo = async () => {
    setSeeding(true);
    setSeedMessage(null);
    setError(null);
    try {
      const result = await seedAllCollectionsToFirestore(false);
      await refreshSiteData();
      await loadMetrics();
      setSeedMessage(
        result.seededCount > 0
          ? `Successfully synced ${result.seededCount} demo records into Firestore.`
          : 'All Firestore collections already contain data. No existing records were overwritten.'
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Seeding failed.');
    } finally {
      setSeeding(false);
    }
  };

  const monthlyChartData = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const enq of enquiries) {
      const key = enq.monthKey || (enq.createdAt || '').slice(0, 7) || '2026-12';
      counts[key] = (counts[key] || 0) + 1;
    }
    const sortedKeys = Object.keys(counts).sort();
    if (sortedKeys.length === 0) {
      return [
        { month: '2026-09', enquiries: 0 },
        { month: '2026-10', enquiries: 0 },
        { month: '2026-11', enquiries: 0 },
        { month: '2026-12', enquiries: 0 },
      ];
    }
    return sortedKeys.map((month) => ({ month, enquiries: counts[month] }));
  }, [enquiries]);

  const newEnquiriesCount = enquiries.filter((e) => e.status === 'new').length;
  const quotedCount = enquiries.filter((e) => e.status === 'quoted').length;

  return (
    <div className="space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#0B2A4A]">
            Executive CMS Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Live enquiry pipeline, monthly volume analytics, and Firestore CMS status.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleSeedDemo}
            disabled={seeding}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0B2A4A] hover:bg-[#133B66] text-white text-xs font-semibold rounded-md transition-colors disabled:opacity-60 cursor-pointer"
          >
            {seeding ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Database className="w-3.5 h-3.5 text-[#F28C28]" />
            )}
            <span>{seeding ? 'Syncing Firestore...' : 'Seed Demo Content to Firestore'}</span>
          </button>
          <button
            type="button"
            onClick={() => void loadMetrics()}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-md cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </button>
        </div>
      </div>

      {seedMessage && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-md flex items-center gap-2 text-xs text-emerald-800">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{seedMessage}</span>
        </div>
      )}

      {error && (
        <div className="p-3.5 bg-red-50 border border-red-200 rounded-md text-xs text-red-700">
          {error}
        </div>
      )}

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          {
            label: 'Total Enquiries',
            value: enquiries.length,
            sub: `${quotedCount} quoted to date`,
          },
          {
            label: 'New / Pending RFQs',
            value: newEnquiriesCount,
            sub: 'Awaiting engineering review',
          },
          {
            label: 'Published Products',
            value: products.length,
            sub: 'Across all industrial divisions',
          },
          {
            label: 'Job Applications',
            value: applications.length,
            sub: `${jobs.length} active job openings`,
          },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white border border-slate-200 rounded-lg p-5">
            <div className="text-xs font-medium text-slate-500">{kpi.label}</div>
            <div className="font-mono text-3xl font-bold text-[#0B2A4A] mt-2 tabular-nums">
              {loading ? '—' : kpi.value}
            </div>
            <div className="text-xs text-slate-500 mt-1">{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* Monthly Chart + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-display text-base font-bold text-[#0B2A4A]">
                Monthly Enquiries Volume
              </h2>
              <p className="text-xs text-slate-500">Submitted RFQs &amp; contact forms by month</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyChartData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#475569' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#475569' }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '6px',
                    border: '1px solid #CBD5E1',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="enquiries" fill="#0B2A4A" radius={[4, 4, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-base font-bold text-[#0B2A4A] mb-1">
              Quick CMS Shortcuts
            </h2>
            <p className="text-xs text-slate-500 mb-5">
              Jump directly to frequently updated manufacturing content modules.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Manage Products', to: '/admin/products' },
                { label: 'Review Enquiries', to: '/admin/enquiries' },
                { label: 'Edit Hero Slider', to: '/admin/hero-slides' },
                { label: 'Edit Inner Pages', to: '/admin/pages' },
                { label: 'Upload Downloads', to: '/admin/downloads' },
                { label: 'Site Settings', to: '/admin/settings' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="px-3.5 py-2.5 bg-[#F7F9FC] hover:bg-slate-100 border border-slate-200 rounded-md text-xs font-semibold text-[#0B2A4A] flex items-center justify-between transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F28C28]" />
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500">
            First-run tip: Click <strong>Seed Demo Content to Firestore</strong> above to persist
            all default TSPL pages, products, milestones, and sample enquiries into your live
            database for editing.
          </div>
        </div>
      </div>

      {/* Recent Enquiries Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-[#0B2A4A]">Recent Enquiries</h2>
          <Link
            to="/admin/enquiries"
            className="text-xs font-semibold text-[#F28C28] hover:underline"
          >
            Manage All &amp; Export CSV &rarr;
          </Link>
        </div>

        {loading ? (
          <div className="p-6 text-xs text-slate-500">Loading enquiries...</div>
        ) : enquiries.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No enquiries stored in Firestore yet. Submit one from the Contact page or click Seed
            Demo Content above.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-3 px-6 font-semibold">Date</th>
                  <th className="py-3 px-6 font-semibold">Contact</th>
                  <th className="py-3 px-6 font-semibold">Subject</th>
                  <th className="py-3 px-6 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {enquiries.slice(0, 6).map((enq) => (
                  <tr key={enq.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-6 font-mono text-xs text-slate-500 whitespace-nowrap tabular-nums">
                      {(enq.createdAt || '').slice(0, 10) || enq.monthKey}
                    </td>
                    <td className="py-3 px-6">
                      <div className="font-semibold text-[#0B2A4A] text-xs">{enq.fullName}</div>
                      <div className="text-xs text-slate-500">{enq.company || enq.email}</div>
                    </td>
                    <td className="py-3 px-6 text-xs text-slate-700 max-w-md truncate">
                      {enq.subject}
                    </td>
                    <td className="py-3 px-6 text-xs font-semibold capitalize text-[#0B2A4A]">
                      {enq.status.replace('_', ' ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

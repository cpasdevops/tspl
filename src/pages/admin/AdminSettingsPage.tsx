import React, { useEffect, useState } from 'react';
import { CheckCircle2, Save } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { saveSiteSettings } from '../../services/cmsService';
import type { SiteSettings, StatCounter } from '../../types/cms';
import { FileUploadField } from '../../components/common/FileUploadField';

export const AdminSettingsPage: React.FC = () => {
  const { settings, refreshSiteData } = useSiteData();
  const [form, setForm] = useState<SiteSettings>(settings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      await saveSiteSettings(form);
      await refreshSiteData();
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save site settings.');
    } finally {
      setSaving(false);
    }
  };

  const updateStat = (idx: number, field: keyof StatCounter, value: string | number) => {
    const next = [...(form.stats || [])];
    next[idx] = { ...next[idx], [field]: value };
    setForm({ ...form, stats: next });
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-[#0B2A4A]">Site Settings</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Configure corporate branding, header/footer contact details, Google Map coordinates,
          social URLs, and homepage metrics.
        </p>
      </div>

      {saved && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-md flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Site settings updated and synced across the public website.</span>
        </div>
      )}
      {error && (
        <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Branding */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-[#0B2A4A]">Brand Identity</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Short Brand Name *
              </label>
              <input
                type="text"
                required
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Legal Company Name *
              </label>
              <input
                type="text"
                required
                value={form.legalName}
                onChange={(e) => setForm({ ...form, legalName: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Corporate Tagline
            </label>
            <input
              type="text"
              value={form.tagline || ''}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
            />
          </div>
          <FileUploadField
            label="Corporate Logo (PNG/SVG/WebP)"
            kind="image"
            value={form.logoUrl || ''}
            placeholder="Leave blank to use default TSPL architectural mark"
            onChange={(url) => setForm({ ...form, logoUrl: url })}
          />
        </div>

        {/* Contact & Plant Location */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-[#0B2A4A]">
            Contact Info &amp; Google Map Coordinates
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Phone *</label>
              <input
                type="text"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Sales Email *
              </label>
              <input
                type="email"
                required
                value={form.salesEmail}
                onChange={(e) => setForm({ ...form, salesEmail: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Working Hours
              </label>
              <input
                type="text"
                value={form.workingHours || ''}
                onChange={(e) => setForm({ ...form, workingHours: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                HQ Registered Address *
              </label>
              <textarea
                rows={2}
                required
                value={form.hqAddress}
                onChange={(e) => setForm({ ...form, hqAddress: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Manufacturing Plant Address
              </label>
              <textarea
                rows={2}
                value={form.plantAddress || ''}
                onChange={(e) => setForm({ ...form, plantAddress: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Plant Map Latitude *
              </label>
              <input
                type="number"
                step="0.0001"
                required
                value={form.mapLat}
                onChange={(e) => setForm({ ...form, mapLat: Number(e.target.value) })}
                className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Plant Map Longitude *
              </label>
              <input
                type="number"
                step="0.0001"
                required
                value={form.mapLng}
                onChange={(e) => setForm({ ...form, mapLng: Number(e.target.value) })}
                className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md"
              />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-[#0B2A4A]">Social Links</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">LinkedIn</label>
              <input
                type="url"
                value={form.linkedinUrl || ''}
                onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">YouTube</label>
              <input
                type="url"
                value={form.youtubeUrl || ''}
                onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">X / Twitter</label>
              <input
                type="url"
                value={form.xUrl || ''}
                onChange={(e) => setForm({ ...form, xUrl: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
              />
            </div>
          </div>
        </div>

        {/* Homepage Stats Counters */}
        {form.stats && form.stats.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
            <h2 className="font-display text-base font-bold text-[#0B2A4A]">
              Homepage Animated Counters
            </h2>
            <div className="space-y-3">
              {form.stats.map((st, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                  <input
                    type="text"
                    value={st.label}
                    onChange={(e) => updateStat(idx, 'label', e.target.value)}
                    placeholder="Label"
                    className="sm:col-span-4 px-2.5 py-1.5 text-xs border border-slate-300 rounded"
                  />
                  <input
                    type="number"
                    value={st.value}
                    onChange={(e) => updateStat(idx, 'value', Number(e.target.value))}
                    placeholder="Number"
                    className="sm:col-span-2 px-2.5 py-1.5 text-xs font-mono border border-slate-300 rounded"
                  />
                  <input
                    type="text"
                    value={st.suffix}
                    onChange={(e) => updateStat(idx, 'suffix', e.target.value)}
                    placeholder="Suffix"
                    className="sm:col-span-2 px-2.5 py-1.5 text-xs border border-slate-300 rounded"
                  />
                  <input
                    type="text"
                    value={st.context}
                    onChange={(e) => updateStat(idx, 'context', e.target.value)}
                    placeholder="Context note"
                    className="sm:col-span-4 px-2.5 py-1.5 text-xs border border-slate-300 rounded"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#F28C28] hover:bg-[#D97516] text-white text-sm font-semibold rounded-md transition-colors disabled:opacity-60 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving Settings...' : 'Save Site Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

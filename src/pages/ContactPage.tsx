import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { useAuth } from '../context/AuthContext';
import { submitEnquiry } from '../services/cmsService';
import { SeoHead } from '../components/common/SeoHead';
import { PlantGoogleMap } from '../components/contact/PlantGoogleMap';

export const ContactPage: React.FC = () => {
  const { settings, products } = useSiteData();
  const { user, profile } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    fullName: profile?.displayName || user?.displayName || '',
    company: profile?.company || '',
    email: user?.email || '',
    phone: profile?.phone || '',
    productId: '',
    subject: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const selectedProd = products.find((p) => p.id === form.productId);
      await submitEnquiry({
        userId: user?.uid || '',
        fullName: form.fullName,
        company: form.company,
        email: form.email,
        phone: form.phone,
        subject: form.subject || (selectedProd ? `Enquiry: ${selectedProd.title}` : 'General Enquiry'),
        productId: selectedProd?.id || '',
        productTitle: selectedProd?.title || '',
        message: form.message,
      });
      setSubmitted(true);
      setForm((prev) => ({ ...prev, productId: '', subject: '', message: '' }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <SeoHead
        title="Contact & Request Quotation | TSPL"
        description="Contact TSPL Pune manufacturing plant for sheet metal fabrication, fire-rated doors, and modular cleanroom quotations."
      />

      <section className="bg-[#0B2A4A] text-white py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="text-xs text-slate-300 mb-3">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#F28C28]">Contact</span>
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight mb-3">
            Contact Engineering &amp; Sales
          </h1>
          <p className="text-slate-300 max-w-2xl">
            Submit your project specifications or schedule a factory tour at our Chakan MIDC plants.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F7F9FC]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#0B2A4A] mb-2">
                Send an Enquiry
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                {user
                  ? 'Signed in — this enquiry will automatically appear in your My Account dashboard.'
                  : 'Sign in if you want to track quotation updates inside your customer portal.'}
              </p>

              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                  <h3 className="font-display text-xl font-bold text-[#0B2A4A] mb-2">
                    Thank You — Enquiry Logged
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto mb-6">
                    Our sales engineering team has received your message and will reply within one
                    business day.
                  </p>
                  <div className="flex justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2 text-xs font-semibold bg-[#0B2A4A] text-white rounded-md cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                    {user && (
                      <Link
                        to="/account"
                        className="px-4 py-2 text-xs font-semibold bg-slate-100 text-[#0B2A4A] rounded-md"
                      >
                        View My Enquiries
                      </Link>
                    )}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Product of Interest (Optional)
                      </label>
                      <select
                        value={form.productId}
                        onChange={(e) => setForm({ ...form, productId: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#0B2A4A]"
                      >
                        <option value="">General / Custom Fabrication</option>
                        {products.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Subject *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="e.g., RFQ for Cleanroom Doors / IP66 Enclosures"
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Project Specifications &amp; Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share dimensions, quantities, standards (UL/BS/ISO/IP), and target delivery schedule..."
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#F28C28] hover:bg-[#D97516] text-white text-sm font-semibold rounded-md transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Submitting...' : 'Submit Engineering Enquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Plant Details & Google Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0B2A4A]">
                Corporate HQ &amp; Manufacturing Plant
              </h2>
              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#F28C28] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-semibold text-[#0B2A4A]">Registered Office</div>
                    <p className="text-xs leading-relaxed mt-0.5">{settings.hqAddress}</p>
                  </div>
                </div>
                {settings.plantAddress && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#F28C28] shrink-0 mt-1" />
                    <div>
                      <div className="text-xs font-semibold text-[#0B2A4A]">Plant Floor</div>
                      <p className="text-xs leading-relaxed mt-0.5">{settings.plantAddress}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#F28C28] shrink-0" />
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                    className="text-xs font-semibold text-[#0B2A4A] hover:text-[#F28C28] tabular-nums"
                  >
                    {settings.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#F28C28] shrink-0" />
                  <a
                    href={`mailto:${settings.salesEmail}`}
                    className="text-xs font-semibold text-[#0B2A4A] hover:text-[#F28C28]"
                  >
                    {settings.salesEmail}
                  </a>
                </div>
                {settings.workingHours && (
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-[#F28C28] shrink-0" />
                    <span className="text-xs">{settings.workingHours}</span>
                  </div>
                )}
              </div>
            </div>

            <PlantGoogleMap
              lat={settings.mapLat || 18.7606}
              lng={settings.mapLng || 73.8636}
              title={`${settings.companyName} Manufacturing Plant`}
              address={settings.hqAddress}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

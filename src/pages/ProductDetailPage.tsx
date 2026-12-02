import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, FileText, Mail, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { useAuth } from '../context/AuthContext';
import { submitEnquiry } from '../services/cmsService';
import { SeoHead } from '../components/common/SeoHead';
import { SafeImage } from '../components/common/SafeImage';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { products, categories } = useSiteData();
  const { user, profile } = useAuth();

  const product = useMemo(() => products.find((p) => p.slug === slug), [products, slug]);
  const category = useMemo(
    () => (product ? categories.find((c) => c.id === product.categoryId) : undefined),
    [categories, product]
  );

  const [selectedImage, setSelectedImage] = useState(0);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    fullName: profile?.displayName || user?.displayName || '',
    company: profile?.company || '',
    email: user?.email || '',
    phone: profile?.phone || '',
    message: '',
  });

  if (!product) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-20">
        <h1 className="font-display text-3xl font-bold text-[#0B2A4A] mb-3">Product Not Found</h1>
        <Link to="/products" className="text-sm font-semibold text-[#F28C28] hover:underline">
          &larr; Back to Product Catalog
        </Link>
      </div>
    );
  }

  const gallery = product.gallery.length > 0 ? product.gallery : [''];

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await submitEnquiry({
        userId: user?.uid || '',
        fullName: form.fullName,
        company: form.company,
        email: form.email,
        phone: form.phone,
        subject: `Product Enquiry: ${product.title}${product.sku ? ` (${product.sku})` : ''}`,
        productId: product.id,
        productTitle: product.title,
        message: form.message,
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <SeoHead
        title={product.seoTitle || `${product.title} | TSPL`}
        description={product.seoDescription || product.summary}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-3.5 text-xs text-slate-500">
          <Link to="/" className="hover:text-[#0B2A4A]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-[#0B2A4A]">
            Products
          </Link>
          {category && (
            <>
              <span className="mx-2">/</span>
              <Link to={`/products/category/${category.slug}`} className="hover:text-[#0B2A4A]">
                {category.name}
              </Link>
            </>
          )}
          <span className="mx-2">/</span>
          <span className="text-[#0B2A4A] font-semibold">{product.title}</span>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="py-12 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Interactive Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[4/3] bg-slate-100 border border-slate-200 rounded-lg overflow-hidden">
              <SafeImage
                src={gallery[selectedImage] || gallery[0]}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {gallery.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-[4/3] rounded-md overflow-hidden border-2 transition-colors cursor-pointer ${
                      selectedImage === idx
                        ? 'border-[#F28C28]'
                        : 'border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <SafeImage
                      src={img}
                      alt={`${product.title} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="text-xs text-slate-500 mb-2">
                {category?.name || 'Industrial Product'}
                {product.sku && (
                  <>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono text-[#0B2A4A] font-medium">SKU: {product.sku}</span>
                  </>
                )}
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B2A4A] tracking-tight mb-4">
                {product.title}
              </h1>
              <p className="text-base text-slate-700 font-medium leading-relaxed mb-4">
                {product.summary}
              </p>
              <p className="text-sm text-slate-600 leading-7 mb-7">{product.description}</p>

              {product.applications && product.applications.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-xs font-bold text-[#0B2A4A] tracking-wide mb-3">
                    Primary Industrial Applications
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {product.applications.map((app) => (
                      <li key={app} className="text-sm text-slate-700 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F28C28] shrink-0" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3 pt-6 border-t border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setError(null);
                  setEnquiryOpen(true);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#F28C28] hover:bg-[#D97516] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Enquire Now</span>
              </button>

              {product.brochureUrl && (
                <a
                  href={product.brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B2A4A] hover:bg-[#133B66] text-white text-sm font-semibold rounded-md transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#F28C28]" />
                  <span>Download Brochure PDF</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications Table */}
      <section className="py-14 bg-[#F7F9FC] border-t border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-[#0B2A4A] mb-6">
            Technical Specifications
          </h2>
          <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0B2A4A] text-white text-xs">
                  <th className="py-3.5 px-5 font-semibold">Parameter</th>
                  <th className="py-3.5 px-5 font-semibold">Engineering Specification</th>
                  <th className="py-3.5 px-5 font-semibold">Reference Standard</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {product.specs.map((spec) => (
                  <tr key={spec.parameter} className="hover:bg-slate-50">
                    <td className="py-3.5 px-5 font-semibold text-[#0B2A4A] whitespace-nowrap">
                      {spec.parameter}
                    </td>
                    <td className="py-3.5 px-5 text-slate-700 font-mono text-xs sm:text-sm tabular-nums">
                      {spec.value}
                    </td>
                    <td className="py-3.5 px-5 text-slate-500 text-xs sm:text-sm">
                      {spec.standard || 'TSPL Standard'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Product Enquiry Modal */}
      {enquiryOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-[#0B2A4A] text-white">
              <div>
                <h2 className="font-display text-base font-bold">Product Quotation Request</h2>
                <p className="text-xs text-slate-300">{product.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setEnquiryOpen(false)}
                className="p-1.5 text-slate-300 hover:text-white cursor-pointer"
                aria-label="Close enquiry dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="p-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                <h3 className="font-display text-lg font-bold text-[#0B2A4A] mb-2">
                  Enquiry Submitted Successfully
                </h3>
                <p className="text-sm text-slate-600 mb-6">
                  Our sales engineering desk has logged your request for {product.title} and will
                  respond within 24 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => setEnquiryOpen(false)}
                  className="px-5 py-2.5 bg-[#0B2A4A] text-white text-sm font-semibold rounded-md cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="p-6 space-y-4">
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
                      Company / Organization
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
                      Work Email *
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
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Quantity, Dimensions &amp; Project Requirements *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Specify quantities, material grade (GPSP/SS304/CRCA), delivery location, and timeline..."
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEnquiryOpen(false)}
                    className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-md cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2 text-sm font-semibold text-white bg-[#F28C28] hover:bg-[#D97516] rounded-md disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? 'Submitting...' : 'Submit Enquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

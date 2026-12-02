import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/common/SeoHead';
import { SafeImage } from '../components/common/SafeImage';
import { SafeRichText } from '../components/common/SafeRichText';

interface CmsPageViewProps {
  slug: string;
}

const CORPORATE_SIDEBAR = [
  { label: 'About Us', to: '/corporate/about' },
  { label: 'Our Vision', to: '/corporate/vision' },
  { label: 'Our Mission', to: '/corporate/mission' },
  { label: 'Milestones', to: '/corporate/milestones' },
  { label: 'Leadership Team', to: '/corporate/team' },
  { label: 'CSR & Sustainability', to: '/corporate/csr' },
];

const OPERATIONS_SIDEBAR = [
  { label: 'Why Choose TSPL', to: '/why-us' },
  { label: 'Manufacturing Infrastructure', to: '/infrastructure' },
  { label: 'Finishing & Testing Facilities', to: '/facilities' },
  { label: 'Quality Assurance & Metrology', to: '/quality' },
  { label: 'Global Exports', to: '/exports' },
];

export const CmsPageView: React.FC<CmsPageViewProps> = ({ slug }) => {
  const { pages, loading } = useSiteData();
  const page = pages.find((p) => p.slug === slug);

  if (loading && !page) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-20">
        <div className="h-8 w-64 bg-slate-200 rounded animate-pulse mb-4" />
        <div className="h-4 w-96 bg-slate-100 rounded animate-pulse" />
      </div>
    );
  }

  if (!page) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-20">
        <h1 className="font-display text-3xl font-bold text-[#0B2A4A] mb-3">Page Not Found</h1>
        <p className="text-slate-600 mb-6">
          The requested corporate content page is not currently published.
        </p>
        <Link to="/" className="text-sm font-semibold text-[#F28C28] hover:underline">
          Return to Homepage
        </Link>
      </div>
    );
  }

  const sidebarItems =
    page.section === 'Corporate' ? CORPORATE_SIDEBAR : OPERATIONS_SIDEBAR;

  return (
    <div>
      <SeoHead
        title={page.seoTitle || `${page.title} | TSPL`}
        description={page.seoDescription || page.subtitle || page.title}
      />

      {/* Page Hero Banner */}
      <section className="relative bg-[#0B2A4A] text-white overflow-hidden">
        {page.heroImageUrl && (
          <div className="absolute inset-0">
            <SafeImage
              src={page.heroImageUrl}
              alt={page.title}
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071D35]/95 via-[#0B2A4A]/85 to-[#0B2A4A]/65" />
          </div>
        )}
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 py-16 lg:py-20">
          <div className="text-xs font-medium text-slate-300 mb-3">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span>{page.section}</span>
            <span className="mx-2">/</span>
            <span className="text-[#F28C28]">{page.title}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl text-balance mb-4">
            {page.title}
          </h1>
          {page.subtitle && (
            <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              {page.subtitle}
            </p>
          )}
        </div>
      </section>

      {/* Highlights Strip */}
      {page.highlights && page.highlights.length > 0 && (
        <section className="bg-[#F7F9FC] border-b border-slate-200">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {page.highlights.map((h) => (
              <div key={h.label} className="bg-white border border-slate-200 rounded-lg p-5">
                <div className="font-mono text-2xl font-bold text-[#0B2A4A] tabular-nums">
                  {h.value}
                </div>
                <div className="text-sm font-semibold text-slate-800 mt-1">{h.label}</div>
                {h.detail && <div className="text-xs text-slate-500 mt-0.5">{h.detail}</div>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Content + Sidebar */}
      <section className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <SafeRichText html={page.bodyHtml} />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#F7F9FC] border border-slate-200 rounded-lg p-6">
              <h2 className="font-display text-sm font-bold text-[#0B2A4A] mb-4">
                {page.section} Navigation
              </h2>
              <ul className="space-y-2">
                {sidebarItems.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={`block px-3.5 py-2 rounded-md text-sm transition-colors ${
                        item.to.endsWith(`/${slug}`)
                          ? 'bg-[#0B2A4A] text-white font-semibold'
                          : 'text-slate-700 hover:bg-slate-200/70'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0B2A4A] text-white rounded-lg p-6">
              <h3 className="font-display text-lg font-bold mb-2">Need Technical Specifications?</h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                Connect with our Pune engineering desk for DFM support, plant audits, or project
                quotations.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F28C28] hover:bg-[#D97516] text-white text-sm font-semibold rounded-md transition-colors"
              >
                Contact Engineering <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

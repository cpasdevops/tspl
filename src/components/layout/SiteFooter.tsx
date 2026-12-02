import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';

export const SiteFooter: React.FC = () => {
  const { settings, categories } = useSiteData();
  const rootCategories = categories.filter((c) => !c.parentId);

  return (
    <footer className="bg-[#071D35] text-slate-300 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand & Addresses */}
        <div className="lg:col-span-4 space-y-5">
          <div className="space-y-2">
            {settings.logoUrl ? (
              <Link
                to="/"
                aria-label={`${settings.companyName} — Home`}
                className="inline-flex items-center bg-white rounded-md px-3.5 py-2 shadow-sm"
              >
                <img
                  src={settings.logoUrl}
                  alt={`${settings.companyName} — Shaping Materials for Tomorrow`}
                  referrerPolicy="no-referrer"
                  className="h-11 w-auto object-contain"
                />
              </Link>
            ) : (
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded bg-white/10 flex items-center justify-center font-display font-extrabold text-white text-sm border-b-2 border-[#F28C28]">
                  TS
                </span>
                <div>
                  <div className="font-display text-lg font-extrabold text-white leading-none">
                    {settings.companyName}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{settings.legalName}</div>
                </div>
              </div>
            )}
            {settings.logoUrl && settings.legalName && (
              <div className="text-xs text-slate-400 font-medium">{settings.legalName}</div>
            )}
          </div>
          <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
            {settings.tagline ||
              'Precision sheet metal fabrication, UL-tested fire-rated steel doors, and ISO-certified modular cleanroom systems.'}
          </p>
          <div className="space-y-2.5 text-sm">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#F28C28] shrink-0 mt-1" />
              <div>
                <div className="text-xs font-semibold text-white">Corporate HQ &amp; Unit 1</div>
                <p className="text-slate-400 text-xs leading-relaxed">{settings.hqAddress}</p>
              </div>
            </div>
            {settings.plantAddress && (
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F28C28] shrink-0 mt-1" />
                <div>
                  <div className="text-xs font-semibold text-white">Manufacturing Plant</div>
                  <p className="text-slate-400 text-xs leading-relaxed">{settings.plantAddress}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Corporate Links */}
        <div className="lg:col-span-2">
          <h3 className="text-sm font-bold text-white font-display mb-4">Corporate</h3>
          <ul className="space-y-2.5 text-sm">
            {[
              { label: 'About Us', to: '/corporate/about' },
              { label: 'Vision & Mission', to: '/corporate/vision' },
              { label: 'Milestones', to: '/corporate/milestones' },
              { label: 'Leadership Team', to: '/corporate/team' },
              { label: 'CSR & Sustainability', to: '/corporate/csr' },
              { label: 'Why Choose TSPL', to: '/why-us' },
            ].map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-slate-400 hover:text-white transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Product Divisions & Operations */}
        <div className="lg:col-span-3">
          <h3 className="text-sm font-bold text-white font-display mb-4">
            Divisions &amp; Capabilities
          </h3>
          <ul className="space-y-2.5 text-sm">
            {rootCategories.map((cat) => (
              <li key={cat.id}>
                <Link
                  to={`/products/category/${cat.slug}`}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/infrastructure" className="text-slate-400 hover:text-white transition-colors">
                CNC Infrastructure
              </Link>
            </li>
            <li>
              <Link to="/quality" className="text-slate-400 hover:text-white transition-colors">
                Quality &amp; Metrology
              </Link>
            </li>
            <li>
              <Link to="/exports" className="text-slate-400 hover:text-white transition-colors">
                Global Exports
              </Link>
            </li>
          </ul>
        </div>

        {/* Quick Contact & Resources */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="text-sm font-bold text-white font-display">Connect &amp; Resources</h3>
          <div className="space-y-2.5 text-sm">
            <a
              href={`tel:${settings.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-2 text-slate-300 hover:text-[#F28C28] tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#F28C28]" />
              {settings.phone}
            </a>
            <a
              href={`mailto:${settings.salesEmail}`}
              className="flex items-center gap-2 text-slate-300 hover:text-[#F28C28]"
            >
              <Mail className="w-4 h-4 text-[#F28C28]" />
              {settings.salesEmail}
            </a>
          </div>
          <div className="pt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-400">
            <Link to="/downloads" className="hover:text-white">
              Downloads
            </Link>
            <Link to="/network" className="hover:text-white">
              Network
            </Link>
            <Link to="/news" className="hover:text-white">
              News
            </Link>
            <Link to="/awards" className="hover:text-white">
              Awards
            </Link>
            <Link to="/careers" className="hover:text-white">
              Careers
            </Link>
            <Link to="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
          <div className="pt-2 text-xs text-slate-400">
            ISO 9001:2015 · ISO 14001:2015 · UL 10C · BS 476 Pt 22
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {settings.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {settings.linkedinUrl && (
              <a
                href={settings.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            )}
            {settings.youtubeUrl && (
              <a
                href={settings.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                YouTube
              </a>
            )}
            <Link to="/login" className="hover:text-white transition-colors">
              Partner &amp; Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

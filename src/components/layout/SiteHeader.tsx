import React, { useMemo, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Download,
  LogIn,
  Mail,
  Menu,
  Phone,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSiteData } from '../../context/SiteDataContext';
import { DEFAULT_LOGO_URL } from '../../data/seedData';

const CORPORATE_LINKS = [
  { label: 'About Us', to: '/corporate/about' },
  { label: 'Vision', to: '/corporate/vision' },
  { label: 'Mission', to: '/corporate/mission' },
  { label: 'Milestones', to: '/corporate/milestones' },
  { label: 'Leadership Team', to: '/corporate/team' },
  { label: 'CSR & Sustainability', to: '/corporate/csr' },
];

export const SiteHeader: React.FC = () => {
  const { settings, categories } = useSiteData();
  const { user, isStaff } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'corporate' | 'products' | null>(null);
  const [mobileSection, setMobileSection] = useState<'corporate' | 'products' | null>(null);

  const nestedCategories = useMemo(() => {
    const roots = categories.filter((c) => !c.parentId);
    return roots.map((root) => ({
      ...root,
      children: categories.filter((c) => c.parentId === root.id),
    }));
  }, [categories]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 py-1 ${
      isActive
        ? 'text-[#F28C28]'
        : 'text-slate-700 hover:text-[#0B2A4A]'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      {/* Top Utility Bar */}
      <div className="bg-[#0B2A4A] text-white text-xs">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 min-w-0">
            <a
              href={`tel:${settings.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#F28C28] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#F28C28]" />
              <span>{settings.phone}</span>
            </a>
            <a
              href={`mailto:${settings.salesEmail}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-200 hover:text-[#F28C28] transition-colors whitespace-nowrap truncate"
            >
              <Mail className="w-3.5 h-3.5 text-[#F28C28]" />
              <span>{settings.salesEmail}</span>
            </a>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Link
              to="/downloads"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#F28C28] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-[#F28C28]" />
              <span>Downloads</span>
            </Link>
            <span className="text-slate-500" aria-hidden="true">
              |
            </span>
            {user ? (
              <div className="flex items-center gap-3.5">
                {isStaff && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1.5 text-[#F28C28] hover:text-white font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Admin CMS</span>
                  </Link>
                )}
                <Link
                  to="/account"
                  className="inline-flex items-center gap-1.5 text-slate-100 hover:text-[#F28C28] transition-colors whitespace-nowrap shrink-0"
                >
                  <User className="w-3.5 h-3.5 text-[#F28C28]" />
                  <span>My Account</span>
                </Link>
              </div>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-slate-100 hover:text-[#F28C28] transition-colors whitespace-nowrap shrink-0"
              >
                <LogIn className="w-3.5 h-3.5 text-[#F28C28]" />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <Link
          to="/"
          aria-label={`${settings.companyName} — Home`}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28] rounded"
        >
          {settings.logoUrl ? (
            <img
              src={settings.logoUrl}
              alt={`${settings.companyName} — Shaping Materials for Tomorrow`}
              referrerPolicy="no-referrer"
              className="h-11 sm:h-12 w-auto object-contain py-0.5"
            />
          ) : (
            <>
              <span className="w-9 h-9 rounded bg-[#0B2A4A] flex items-center justify-center font-display font-extrabold text-white text-sm tracking-tight border-b-2 border-[#F28C28]">
                TS
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight text-[#0B2A4A]">
                {settings.companyName}
              </span>
            </>
          )}
        </Link>

        {/* Desktop Nav Links */}
        <nav
          className="hidden xl:flex items-center gap-4 2xl:gap-5"
          aria-label="Primary Navigation"
          onMouseLeave={() => setOpenDropdown(null)}
        >
          {/* Corporate Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('corporate')}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'corporate' ? null : 'corporate')
              }
              className={`inline-flex items-center gap-1 text-[13px] font-medium py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                location.pathname.startsWith('/corporate')
                  ? 'text-[#F28C28]'
                  : 'text-slate-700 hover:text-[#0B2A4A]'
              }`}
            >
              <span>Corporate</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {openDropdown === 'corporate' && (
              <div className="absolute left-0 top-full pt-1 w-56 z-50">
                <div className="bg-white border border-slate-200 rounded-md shadow-lg py-1.5">
                  {CORPORATE_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#0B2A4A] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/why-us" className={navLinkClass}>
            Why Us
          </NavLink>

          {/* Products Nested Categories Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('products')}
          >
            <Link
              to="/products"
              onClick={() => setOpenDropdown(null)}
              className={`inline-flex items-center gap-1 text-[13px] font-medium py-2 transition-colors whitespace-nowrap shrink-0 ${
                location.pathname.startsWith('/products')
                  ? 'text-[#F28C28]'
                  : 'text-slate-700 hover:text-[#0B2A4A]'
              }`}
            >
              <span>Products</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </Link>

            {openDropdown === 'products' && (
              <div className="absolute left-0 top-full pt-1 w-[560px] z-50">
                <div className="bg-white border border-slate-200 rounded-md shadow-xl p-5 grid grid-cols-3 gap-5">
                  {nestedCategories.map((root) => (
                    <div key={root.id}>
                      <Link
                        to={`/products/category/${root.slug}`}
                        onClick={() => setOpenDropdown(null)}
                        className="block text-xs font-bold text-[#0B2A4A] hover:text-[#F28C28] mb-2 pb-1.5 border-b border-slate-100"
                      >
                        {root.name}
                      </Link>
                      <ul className="space-y-1.5">
                        {root.children.length > 0 ? (
                          root.children.map((sub) => (
                            <li key={sub.id}>
                              <Link
                                to={`/products/category/${sub.slug}`}
                                onClick={() => setOpenDropdown(null)}
                                className="block text-xs text-slate-600 hover:text-[#0B2A4A] py-0.5 transition-colors"
                              >
                                {sub.name}
                              </Link>
                            </li>
                          ))
                        ) : (
                          <li>
                            <Link
                              to={`/products/category/${root.slug}`}
                              onClick={() => setOpenDropdown(null)}
                              className="block text-xs text-slate-500 hover:text-[#0B2A4A] py-0.5"
                            >
                              View Division
                            </Link>
                          </li>
                        )}
                      </ul>
                    </div>
                  ))}
                  <div className="col-span-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500">
                      Custom OEM fabrication &amp; turnkey specifications available
                    </span>
                    <Link
                      to="/products"
                      onClick={() => setOpenDropdown(null)}
                      className="text-xs font-semibold text-[#F28C28] hover:text-[#D97516]"
                    >
                      All Products &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <NavLink to="/infrastructure" className={navLinkClass}>
            Infrastructure
          </NavLink>
          <NavLink to="/facilities" className={navLinkClass}>
            Facilities
          </NavLink>
          <NavLink to="/quality" className={navLinkClass}>
            Quality
          </NavLink>
          <NavLink to="/exports" className={navLinkClass}>
            Exports
          </NavLink>
          <NavLink to="/network" className={navLinkClass}>
            Network
          </NavLink>
          <NavLink to="/news" className={navLinkClass}>
            News
          </NavLink>
          <NavLink to="/awards" className={navLinkClass}>
            Awards
          </NavLink>
          <NavLink to="/careers" className={navLinkClass}>
            Careers
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#F28C28] hover:bg-[#D97516] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Enquire Now
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden p-2 text-[#0B2A4A] hover:bg-slate-100 rounded-md cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileSection(mobileSection === 'corporate' ? null : 'corporate')
                }
                className="w-full flex items-center justify-between py-2.5 text-sm font-semibold text-[#0B2A4A] cursor-pointer"
              >
                <span>Corporate</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileSection === 'corporate' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileSection === 'corporate' && (
                <div className="pl-4 pb-2 space-y-1 border-b border-slate-100">
                  {CORPORATE_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 text-sm text-slate-600 hover:text-[#F28C28]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileSection(mobileSection === 'products' ? null : 'products')
                }
                className="w-full flex items-center justify-between py-2.5 text-sm font-semibold text-[#0B2A4A] cursor-pointer"
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileSection === 'products' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileSection === 'products' && (
                <div className="pl-4 pb-2 space-y-2 border-b border-slate-100">
                  <Link
                    to="/products"
                    onClick={() => setMobileOpen(false)}
                    className="block py-1 text-sm font-semibold text-[#F28C28]"
                  >
                    All Products
                  </Link>
                  {nestedCategories.map((root) => (
                    <div key={root.id} className="space-y-1">
                      <Link
                        to={`/products/category/${root.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="block py-1 text-sm font-medium text-[#0B2A4A]"
                      >
                        {root.name}
                      </Link>
                      {root.children.map((sub) => (
                        <Link
                          key={sub.id}
                          to={`/products/category/${sub.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className="block pl-3 py-1 text-xs text-slate-600"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {[
              { label: 'Why Us', to: '/why-us' },
              { label: 'Infrastructure', to: '/infrastructure' },
              { label: 'Facilities', to: '/facilities' },
              { label: 'Quality', to: '/quality' },
              { label: 'Exports', to: '/exports' },
              { label: 'Network', to: '/network' },
              { label: 'News', to: '/news' },
              { label: 'Awards', to: '/awards' },
              { label: 'Careers', to: '/careers' },
              { label: 'Downloads', to: '/downloads' },
              { label: 'Contact', to: '/contact' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm font-medium text-slate-700 hover:text-[#0B2A4A] border-b border-slate-100 last:border-b-0"
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-3 flex gap-3">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-4 py-2.5 text-sm font-semibold text-white bg-[#F28C28] rounded-md"
              >
                Enquire Now
              </Link>
              <Link
                to={user ? '/account' : '/login'}
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-4 py-2.5 text-sm font-semibold text-[#0B2A4A] bg-slate-100 rounded-md"
              >
                {user ? 'Account' : 'Login'}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

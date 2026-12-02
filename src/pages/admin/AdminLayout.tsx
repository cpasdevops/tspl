import React, { useState } from 'react';
import { Link, NavLink, Navigate, Outlet, useLocation } from 'react-router-dom';
import {
  Award,
  Briefcase,
  Building2,
  Download,
  ExternalLink,
  FileText,
  FolderTree,
  Globe,
  Image,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Milestone,
  Newspaper,
  Package,
  Settings,
  ShieldAlert,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSiteData } from '../../context/SiteDataContext';
import { DEFAULT_LOGO_URL } from '../../data/seedData';
import { SeoHead } from '../../components/common/SeoHead';

interface NavGroup {
  title: string;
  items: { label: string; to: string; icon: React.ComponentType<{ className?: string }>; adminOnly?: boolean }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    title: 'Overview',
    items: [{ label: 'Dashboard', to: '/admin', icon: LayoutDashboard }],
  },
  {
    title: 'Lead & Hiring',
    items: [
      { label: 'Enquiries & CSV', to: '/admin/enquiries', icon: Mail },
      { label: 'Jobs & Applications', to: '/admin/careers', icon: Briefcase },
    ],
  },
  {
    title: 'Product Catalog',
    items: [
      { label: 'Categories', to: '/admin/categories', icon: FolderTree },
      { label: 'Products', to: '/admin/products', icon: Package },
    ],
  },
  {
    title: 'Website CMS',
    items: [
      { label: 'Hero Slides', to: '/admin/hero-slides', icon: Image },
      { label: 'Page Content', to: '/admin/pages', icon: FileText },
      { label: 'Milestones', to: '/admin/milestones', icon: Milestone },
      { label: 'Team', to: '/admin/team', icon: Users },
      { label: 'Clients', to: '/admin/clients', icon: Building2 },
      { label: 'Network', to: '/admin/network', icon: Globe },
      { label: 'News', to: '/admin/news', icon: Newspaper },
      { label: 'Awards', to: '/admin/awards', icon: Award },
      { label: 'Downloads', to: '/admin/downloads', icon: Download },
    ],
  },
  {
    title: 'System',
    items: [
      { label: 'Users & Roles', to: '/admin/users', icon: Users, adminOnly: true },
      { label: 'Site Settings', to: '/admin/settings', icon: Settings },
    ],
  },
];

export const AdminLayout: React.FC = () => {
  const { user, profile, role, isAdmin, isStaff, loading, logout } = useAuth();
  const { settings } = useSiteData();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F9FC] flex items-center justify-center text-sm text-slate-500">
        Verifying administrator session...
      </div>
    );
  }

  if (!user) {
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }

  if (!isStaff) {
    return (
      <div className="min-h-screen bg-[#F7F9FC] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-lg p-8 text-center">
          <ShieldAlert className="w-10 h-10 text-[#F28C28] mx-auto mb-3" />
          <h1 className="font-display text-xl font-bold text-[#0B2A4A] mb-2">
            Restricted Admin Area
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            Your account ({user.email}) has role <strong>{role}</strong>. Admin or Editor
            permissions are required to access the TSPL CMS.
          </p>
          <div className="flex justify-center gap-3">
            <Link
              to="/account"
              className="px-4 py-2 text-xs font-semibold bg-[#0B2A4A] text-white rounded-md"
            >
              My Account
            </Link>
            <Link
              to="/"
              className="px-4 py-2 text-xs font-semibold bg-slate-100 text-slate-700 rounded-md"
            >
              Public Site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentSection =
    NAV_GROUPS.flatMap((g) => g.items).find((i) => i.to === location.pathname)?.label ||
    'Admin Panel';

  const sidebarContent = (
    <div className="h-full flex flex-col bg-[#071D35] text-slate-200">
      <div className="h-16 px-4 flex items-center justify-between border-b border-white/10 shrink-0">
        <Link to="/admin" className="flex items-center gap-2.5 min-w-0">
          <span className="bg-white rounded px-2 py-1 inline-flex items-center shrink-0">
            <img
              src={settings.logoUrl || DEFAULT_LOGO_URL}
              alt={`${settings.companyName} Logo`}
              referrerPolicy="no-referrer"
              className="h-7 w-auto object-contain"
            />
          </span>
          <div className="min-w-0">
            <div className="font-display text-xs font-bold text-white leading-none truncate">CMS</div>
            <div className="text-[11px] text-slate-400 mt-0.5 capitalize truncate">{role} Console</div>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 text-slate-400 hover:text-white cursor-pointer"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV_GROUPS.map((group) => {
          const visibleItems = group.items.filter((i) => !i.adminOnly || isAdmin);
          if (visibleItems.length === 0) return null;
          return (
            <div key={group.title}>
              <div className="px-3 mb-1.5 text-[11px] font-semibold text-slate-400 tracking-wide">
                {group.title}
              </div>
              <div className="space-y-0.5">
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/admin'}
                      onClick={() => setSidebarOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                          isActive
                            ? 'bg-[#F28C28] text-white font-semibold'
                            : 'text-slate-300 hover:bg-white/10 hover:text-white'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 text-xs">
        <div className="font-semibold text-white truncate">
          {profile?.displayName || user.displayName || 'Admin'}
        </div>
        <div className="text-slate-400 truncate mb-3">{user.email}</div>
        <button
          type="button"
          onClick={() => void logout()}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-white/10 hover:bg-white/15 text-slate-200 rounded-md transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex">
      <SeoHead
        title={`${currentSection} | TSPL Admin CMS`}
        description="TSPL corporate manufacturing website content management system."
      />

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 fixed inset-y-0 left-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-64 h-full shadow-2xl">{sidebarContent}</div>
          <div
            className="flex-1 bg-slate-950/50"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-md cursor-pointer"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-sm text-slate-500 truncate">
              <span>Admin</span>
              <span className="mx-2">/</span>
              <span className="font-semibold text-[#0B2A4A]">{currentSection}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B2A4A] bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap"
            >
              <span>View Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

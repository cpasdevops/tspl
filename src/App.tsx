import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PublicLayout } from './components/layout/PublicLayout';
import { HomePage } from './pages/HomePage';
import { CmsPageView } from './pages/CmsPageView';
import { MilestonesPage } from './pages/MilestonesPage';
import { TeamPage } from './pages/TeamPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { NetworkPage } from './pages/NetworkPage';
import { NewsPage } from './pages/NewsPage';
import { AwardsPage } from './pages/AwardsPage';
import { DownloadsPage } from './pages/DownloadsPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { LoginPage } from './pages/LoginPage';
import { AccountPage } from './pages/AccountPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminCrudManager } from './pages/admin/AdminCrudManager';
import { AdminProductsPage } from './pages/admin/AdminProductsPage';
import { AdminEnquiriesPage } from './pages/admin/AdminEnquiriesPage';
import { AdminCareersPage } from './pages/admin/AdminCareersPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';

export default function App() {
  const [mapsQuotaReached, setMapsQuotaReached] = useState(false);

  useEffect(() => {
    const handler = () => setMapsQuotaReached(true);
    window.addEventListener('gmp-quota-exceeded', handler);
    return () => window.removeEventListener('gmp-quota-exceeded', handler);
  }, []);

  return (
    <>
      {mapsQuotaReached && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Routes>
        {/* Public Corporate Website */}
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />

          {/* Corporate Dropdown Pages */}
          <Route path="/corporate/about" element={<CmsPageView slug="about" />} />
          <Route path="/corporate/vision" element={<CmsPageView slug="vision" />} />
          <Route path="/corporate/mission" element={<CmsPageView slug="mission" />} />
          <Route path="/corporate/milestones" element={<MilestonesPage />} />
          <Route path="/corporate/team" element={<TeamPage />} />
          <Route path="/corporate/csr" element={<CmsPageView slug="csr" />} />

          {/* Capabilities & Operations Pages */}
          <Route path="/why-us" element={<CmsPageView slug="why-us" />} />
          <Route path="/infrastructure" element={<CmsPageView slug="infrastructure" />} />
          <Route path="/facilities" element={<CmsPageView slug="facilities" />} />
          <Route path="/quality" element={<CmsPageView slug="quality" />} />
          <Route path="/exports" element={<CmsPageView slug="exports" />} />

          {/* Product Catalog & Details */}
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/category/:categorySlug" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />

          {/* Network, News, Awards, Downloads, Careers, Contact */}
          <Route path="/network" element={<NetworkPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:slug" element={<NewsPage />} />
          <Route path="/awards" element={<AwardsPage />} />
          <Route path="/downloads" element={<DownloadsPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Auth & Customer Account */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/account" element={<AccountPage />} />
        </Route>

        {/* Admin CMS Panel (Protected to Admin & Editor Roles) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="hero-slides" element={<AdminCrudManager moduleKey="heroSlides" />} />
          <Route path="pages" element={<AdminCrudManager moduleKey="pages" />} />
          <Route path="categories" element={<AdminCrudManager moduleKey="productCategories" />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="milestones" element={<AdminCrudManager moduleKey="milestones" />} />
          <Route path="team" element={<AdminCrudManager moduleKey="teamMembers" />} />
          <Route path="clients" element={<AdminCrudManager moduleKey="clients" />} />
          <Route path="network" element={<AdminCrudManager moduleKey="networkLocations" />} />
          <Route path="news" element={<AdminCrudManager moduleKey="news" />} />
          <Route path="awards" element={<AdminCrudManager moduleKey="awards" />} />
          <Route path="downloads" element={<AdminCrudManager moduleKey="downloads" />} />
          <Route path="careers" element={<AdminCareersPage />} />
          <Route path="enquiries" element={<AdminEnquiriesPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

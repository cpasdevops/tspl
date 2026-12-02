import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import {
  deleteDocument,
  getAwards,
  getClients,
  getCmsPages,
  getDownloads,
  getHeroSlides,
  getJobs,
  getMilestones,
  getNetworkLocations,
  getNewsArticles,
  getProductCategories,
  getTeamMembers,
  saveDocument,
  slugify,
} from '../../services/cmsService';
import { useSiteData } from '../../context/SiteDataContext';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { FileUploadField } from '../../components/common/FileUploadField';
import { RichTextEditor } from '../../components/admin/RichTextEditor';

export type CrudModuleKey =
  | 'heroSlides'
  | 'pages'
  | 'productCategories'
  | 'milestones'
  | 'teamMembers'
  | 'clients'
  | 'networkLocations'
  | 'news'
  | 'awards'
  | 'downloads'
  | 'jobs';

interface FieldSpec {
  name: string;
  label: string;
  type:
    | 'text'
    | 'textarea'
    | 'number'
    | 'boolean'
    | 'select'
    | 'image'
    | 'pdf'
    | 'richtext'
    | 'lines'
    | 'date';
  required?: boolean;
  options?: { label: string; value: string }[];
  placeholder?: string;
  maxLength?: number;
}

interface ModuleConfig {
  collection: CrudModuleKey;
  idPrefix: string;
  title: string;
  subtitle: string;
  columns: { key: string; label: string }[];
  searchFields: string[];
  defaults: () => Record<string, unknown>;
  fields: (extraOptions: Record<string, { label: string; value: string }[]>) => FieldSpec[];
  fetchAll: () => Promise<Record<string, unknown>[]>;
  prepareSave?: (raw: Record<string, unknown>) => Record<string, unknown>;
}

const MODULE_CONFIGS: Record<CrudModuleKey, ModuleConfig> = {
  heroSlides: {
    collection: 'heroSlides',
    idPrefix: 'slide',
    title: 'Hero Slides',
    subtitle: 'Manage homepage hero slider banners, headlines, CTAs, and display order.',
    columns: [
      { key: 'order', label: 'Order' },
      { key: 'title', label: 'Headline' },
      { key: 'ctaLabel', label: 'CTA' },
      { key: 'published', label: 'Published' },
    ],
    searchFields: ['title', 'subtitle', 'eyebrow'],
    defaults: () => ({
      eyebrow: 'ISO 9001:2015 Certified',
      title: '',
      subtitle: '',
      ctaLabel: 'Explore Products',
      ctaLink: '/products',
      imageUrl: '',
      order: 1,
      published: true,
    }),
    fields: () => [
      { name: 'eyebrow', label: 'Eyebrow Text', type: 'text', maxLength: 80 },
      { name: 'title', label: 'Slide Headline', type: 'text', required: true, maxLength: 140 },
      { name: 'subtitle', label: 'Subtitle', type: 'textarea', required: true, maxLength: 360 },
      { name: 'ctaLabel', label: 'Button Label', type: 'text', required: true, maxLength: 60 },
      { name: 'ctaLink', label: 'Button Route / URL', type: 'text', required: true, maxLength: 200 },
      { name: 'imageUrl', label: 'Background Image (16:9)', type: 'image', required: true },
      { name: 'order', label: 'Display Order', type: 'number', required: true },
      { name: 'published', label: 'Published on Public Site', type: 'boolean' },
    ],
    fetchAll: async () => (await getHeroSlides(false)) as unknown as Record<string, unknown>[],
    prepareSave: (raw) => ({
      ...raw,
      order: Number(raw.order) || 1,
      published: Boolean(raw.published),
      updatedAt: new Date().toISOString(),
    }),
  },
  pages: {
    collection: 'pages',
    idPrefix: 'page',
    title: 'Corporate & Operations Pages',
    subtitle: 'Edit rich-text content and SEO metadata for About, Vision, Mission, CSR, Why Us, Infrastructure, Facilities, Quality, and Exports.',
    columns: [
      { key: 'section', label: 'Section' },
      { key: 'title', label: 'Page Title' },
      { key: 'slug', label: 'Slug' },
      { key: 'published', label: 'Published' },
    ],
    searchFields: ['title', 'slug', 'section'],
    defaults: () => ({
      slug: '',
      section: 'Corporate',
      title: '',
      subtitle: '',
      heroImageUrl: '',
      bodyHtml: '<h2>Section Heading</h2>\n<p>Enter page content here.</p>',
      seoTitle: '',
      seoDescription: '',
      published: true,
    }),
    fields: () => [
      { name: 'title', label: 'Page Title', type: 'text', required: true, maxLength: 140 },
      {
        name: 'slug',
        label: 'Page Slug (e.g., about, vision, quality)',
        type: 'text',
        required: true,
        maxLength: 80,
      },
      {
        name: 'section',
        label: 'Navigation Section',
        type: 'select',
        required: true,
        options: [
          { label: 'Corporate', value: 'Corporate' },
          { label: 'Capabilities', value: 'Capabilities' },
          { label: 'Operations', value: 'Operations' },
        ],
      },
      { name: 'subtitle', label: 'Subtitle / Lead Summary', type: 'textarea', maxLength: 360 },
      { name: 'heroImageUrl', label: 'Banner Image', type: 'image' },
      { name: 'bodyHtml', label: 'Rich Text Body', type: 'richtext', required: true },
      { name: 'seoTitle', label: 'SEO Meta Title', type: 'text', maxLength: 120 },
      { name: 'seoDescription', label: 'SEO Meta Description', type: 'textarea', maxLength: 240 },
      { name: 'published', label: 'Published', type: 'boolean' },
    ],
    fetchAll: async () => (await getCmsPages(false)) as unknown as Record<string, unknown>[],
    prepareSave: (raw) => {
      const slug = slugify(String(raw.slug || raw.title || 'page'));
      return {
        ...raw,
        id: raw.id || slug,
        slug,
        published: Boolean(raw.published),
        updatedAt: new Date().toISOString(),
      };
    },
  },
  productCategories: {
    collection: 'productCategories',
    idPrefix: 'cat',
    title: 'Product Categories',
    subtitle: 'Organize top-level divisions and nested subcategories shown in the navbar dropdown and catalog.',
    columns: [
      { key: 'order', label: 'Order' },
      { key: 'name', label: 'Category Name' },
      { key: 'slug', label: 'Slug' },
      { key: 'published', label: 'Published' },
    ],
    searchFields: ['name', 'slug', 'description'],
    defaults: () => ({
      name: '',
      slug: '',
      parentId: '',
      description: '',
      imageUrl: '',
      order: 1,
      published: true,
    }),
    fields: (extra) => [
      { name: 'name', label: 'Category Name', type: 'text', required: true, maxLength: 100 },
      { name: 'slug', label: 'URL Slug', type: 'text', required: true, maxLength: 80 },
      {
        name: 'parentId',
        label: 'Parent Category (Leave empty for Top-Level)',
        type: 'select',
        options: [{ label: '— Top-Level Division —', value: '' }, ...(extra.parentCategories || [])],
      },
      { name: 'description', label: 'Description', type: 'textarea', maxLength: 500 },
      { name: 'imageUrl', label: 'Category Thumbnail', type: 'image' },
      { name: 'order', label: 'Sort Order', type: 'number', required: true },
      { name: 'published', label: 'Published', type: 'boolean' },
    ],
    fetchAll: async () => (await getProductCategories(false)) as unknown as Record<string, unknown>[],
    prepareSave: (raw) => ({
      ...raw,
      slug: slugify(String(raw.slug || raw.name || 'category')),
      order: Number(raw.order) || 1,
      published: Boolean(raw.published),
    }),
  },
  milestones: {
    collection: 'milestones',
    idPrefix: 'ms',
    title: 'Corporate Milestones',
    subtitle: 'Manage historical timeline entries shown on /corporate/milestones.',
    columns: [
      { key: 'year', label: 'Year' },
      { key: 'title', label: 'Milestone Title' },
      { key: 'metric', label: 'Key Metric' },
      { key: 'published', label: 'Published' },
    ],
    searchFields: ['year', 'title', 'description'],
    defaults: () => ({
      year: '2026',
      title: '',
      description: '',
      metric: '',
      order: 1,
      published: true,
    }),
    fields: () => [
      { name: 'year', label: 'Year', type: 'text', required: true, maxLength: 12 },
      { name: 'title', label: 'Title', type: 'text', required: true, maxLength: 140 },
      { name: 'metric', label: 'Highlight Metric (Optional)', type: 'text', maxLength: 80 },
      { name: 'description', label: 'Description', type: 'textarea', required: true, maxLength: 800 },
      { name: 'order', label: 'Timeline Order', type: 'number', required: true },
      { name: 'published', label: 'Published', type: 'boolean' },
    ],
    fetchAll: async () => (await getMilestones(false)) as unknown as Record<string, unknown>[],
    prepareSave: (raw) => ({ ...raw, order: Number(raw.order) || 1, published: Boolean(raw.published) }),
  },
  teamMembers: {
    collection: 'teamMembers',
    idPrefix: 'team',
    title: 'Leadership & Engineering Team',
    subtitle: 'Manage leadership profiles displayed on /corporate/team.',
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'role', label: 'Role' },
      { key: 'department', label: 'Department' },
      { key: 'published', label: 'Published' },
    ],
    searchFields: ['name', 'role', 'department'],
    defaults: () => ({
      name: '',
      role: '',
      department: '',
      experience: '',
      bio: '',
      photoUrl: '',
      linkedinUrl: '',
      order: 1,
      published: true,
    }),
    fields: () => [
      { name: 'name', label: 'Full Name', type: 'text', required: true, maxLength: 100 },
      { name: 'role', label: 'Designation / Role', type: 'text', required: true, maxLength: 120 },
      { name: 'department', label: 'Department', type: 'text', required: true, maxLength: 80 },
      { name: 'experience', label: 'Experience (e.g., 18 Years)', type: 'text', maxLength: 60 },
      { name: 'bio', label: 'Biography', type: 'textarea', required: true, maxLength: 1000 },
      { name: 'photoUrl', label: 'Profile Photo', type: 'image' },
      { name: 'order', label: 'Display Order', type: 'number', required: true },
      { name: 'published', label: 'Published', type: 'boolean' },
    ],
    fetchAll: async () => (await getTeamMembers(false)) as unknown as Record<string, unknown>[],
    prepareSave: (raw) => ({ ...raw, order: Number(raw.order) || 1, published: Boolean(raw.published) }),
  },
  clients: {
    collection: 'clients',
    idPrefix: 'cli',
    title: 'Clients & Partners',
    subtitle: 'Manage enterprise client entries displayed in the homepage client carousel.',
    columns: [
      { key: 'order', label: 'Order' },
      { key: 'name', label: 'Client Name' },
      { key: 'sector', label: 'Sector' },
      { key: 'published', label: 'Published' },
    ],
    searchFields: ['name', 'sector'],
    defaults: () => ({
      name: '',
      sector: '',
      logoUrl: '',
      website: '',
      order: 1,
      published: true,
    }),
    fields: () => [
      { name: 'name', label: 'Client Organization Name', type: 'text', required: true, maxLength: 120 },
      { name: 'sector', label: 'Industry Sector', type: 'text', required: true, maxLength: 80 },
      { name: 'logoUrl', label: 'Logo Image (Optional)', type: 'image' },
      { name: 'website', label: 'Website URL', type: 'text', maxLength: 300 },
      { name: 'order', label: 'Sort Order', type: 'number', required: true },
      { name: 'published', label: 'Published', type: 'boolean' },
    ],
    fetchAll: async () => (await getClients(false)) as unknown as Record<string, unknown>[],
    prepareSave: (raw) => ({ ...raw, order: Number(raw.order) || 1, published: Boolean(raw.published) }),
  },
  networkLocations: {
    collection: 'networkLocations',
    idPrefix: 'net',
    title: 'Network & Branch Locations',
    subtitle: 'Manage manufacturing plants, regional sales offices, service hubs, and export desks.',
    columns: [
      { key: 'name', label: 'Location Name' },
      { key: 'type', label: 'Type' },
      { key: 'city', label: 'City' },
      { key: 'region', label: 'Region' },
    ],
    searchFields: ['name', 'city', 'country', 'region'],
    defaults: () => ({
      name: '',
      type: 'Regional Office',
      region: 'West India',
      city: '',
      country: 'India',
      address: '',
      phone: '',
      email: '',
      published: true,
    }),
    fields: () => [
      { name: 'name', label: 'Office / Plant Name', type: 'text', required: true, maxLength: 120 },
      {
        name: 'type',
        label: 'Facility Type',
        type: 'select',
        required: true,
        options: [
          { label: 'Manufacturing Plant', value: 'Manufacturing Plant' },
          { label: 'Regional Office', value: 'Regional Office' },
          { label: 'Export Hub', value: 'Export Hub' },
          { label: 'Service Center', value: 'Service Center' },
        ],
      },
      { name: 'region', label: 'Region (e.g., West India, Europe)', type: 'text', required: true, maxLength: 80 },
      { name: 'city', label: 'City', type: 'text', required: true, maxLength: 80 },
      { name: 'country', label: 'Country', type: 'text', required: true, maxLength: 80 },
      { name: 'address', label: 'Full Street Address', type: 'textarea', required: true, maxLength: 400 },
      { name: 'phone', label: 'Phone Number', type: 'text', maxLength: 40 },
      { name: 'email', label: 'Contact Email', type: 'text', maxLength: 120 },
      { name: 'published', label: 'Published', type: 'boolean' },
    ],
    fetchAll: async () => (await getNetworkLocations(false)) as unknown as Record<string, unknown>[],
    prepareSave: (raw) => ({ ...raw, published: Boolean(raw.published) }),
  },
  news: {
    collection: 'news',
    idPrefix: 'news',
    title: 'News & Press Releases',
    subtitle: 'Publish corporate announcements, project milestones, and certification updates.',
    columns: [
      { key: 'publishedDate', label: 'Date' },
      { key: 'title', label: 'Headline' },
      { key: 'category', label: 'Category' },
      { key: 'published', label: 'Published' },
    ],
    searchFields: ['title', 'category', 'summary'],
    defaults: () => ({
      title: '',
      slug: '',
      category: 'Infrastructure',
      publishedDate: new Date().toISOString().slice(0, 10),
      summary: '',
      content: '',
      imageUrl: '',
      published: true,
    }),
    fields: () => [
      { name: 'title', label: 'Article Headline', type: 'text', required: true, maxLength: 180 },
      { name: 'slug', label: 'URL Slug', type: 'text', required: true, maxLength: 120 },
      { name: 'category', label: 'Category', type: 'text', required: true, maxLength: 60 },
      { name: 'publishedDate', label: 'Publish Date (YYYY-MM-DD)', type: 'date', required: true },
      { name: 'imageUrl', label: 'Featured Photo', type: 'image' },
      { name: 'summary', label: 'Short Summary', type: 'textarea', required: true, maxLength: 400 },
      { name: 'content', label: 'Full Article Body', type: 'textarea', required: true, maxLength: 20000 },
      { name: 'published', label: 'Published', type: 'boolean' },
    ],
    fetchAll: async () => (await getNewsArticles(false)) as unknown as Record<string, unknown>[],
    prepareSave: (raw) => ({
      ...raw,
      slug: slugify(String(raw.slug || raw.title || 'news')),
      published: Boolean(raw.published),
    }),
  },
  awards: {
    collection: 'awards',
    idPrefix: 'awd',
    title: 'Awards & Certifications',
    subtitle: 'Manage ISO certificates, UL/BS test listings, and industry honors.',
    columns: [
      { key: 'year', label: 'Year' },
      { key: 'title', label: 'Award / Certification' },
      { key: 'issuer', label: 'Issuer' },
      { key: 'published', label: 'Published' },
    ],
    searchFields: ['title', 'issuer', 'category', 'year'],
    defaults: () => ({
      title: '',
      issuer: '',
      year: '2026',
      category: 'Quality Certification',
      description: '',
      imageUrl: '',
      published: true,
    }),
    fields: () => [
      { name: 'title', label: 'Award / Certificate Title', type: 'text', required: true, maxLength: 160 },
      { name: 'issuer', label: 'Issuing Authority', type: 'text', required: true, maxLength: 120 },
      { name: 'year', label: 'Year', type: 'text', required: true, maxLength: 12 },
      { name: 'category', label: 'Category', type: 'text', maxLength: 80 },
      { name: 'description', label: 'Description', type: 'textarea', required: true, maxLength: 600 },
      { name: 'imageUrl', label: 'Certificate / Photo', type: 'image' },
      { name: 'published', label: 'Published', type: 'boolean' },
    ],
    fetchAll: async () => (await getAwards(false)) as unknown as Record<string, unknown>[],
    prepareSave: (raw) => ({ ...raw, published: Boolean(raw.published) }),
  },
  downloads: {
    collection: 'downloads',
    idPrefix: 'dl',
    title: 'Technical Downloads Library',
    subtitle: 'Upload PDF brochures, CAD drawings, and ISO compliance packs. Toggle Login Required for partner-only files.',
    columns: [
      { key: 'title', label: 'Document Title' },
      { key: 'category', label: 'Category' },
      { key: 'fileSize', label: 'Size' },
      { key: 'requiresAuth', label: 'Login Gated' },
    ],
    searchFields: ['title', 'category', 'description'],
    defaults: () => ({
      title: '',
      category: 'Product Catalogs',
      description: '',
      fileUrl: '',
      fileSize: '2.5 MB',
      fileType: 'PDF',
      requiresAuth: false,
      published: true,
    }),
    fields: () => [
      { name: 'title', label: 'Document Title', type: 'text', required: true, maxLength: 160 },
      { name: 'category', label: 'Category', type: 'text', required: true, maxLength: 80 },
      { name: 'description', label: 'Description', type: 'textarea', maxLength: 400 },
      { name: 'fileUrl', label: 'PDF Document File', type: 'pdf', required: true },
      { name: 'fileSize', label: 'File Size (e.g., 4.2 MB)', type: 'text', required: true, maxLength: 40 },
      { name: 'fileType', label: 'File Format (e.g., PDF)', type: 'text', required: true, maxLength: 24 },
      { name: 'requiresAuth', label: 'Require User Login to Download', type: 'boolean' },
      { name: 'published', label: 'Published', type: 'boolean' },
    ],
    fetchAll: async () => (await getDownloads(true, true)) as unknown as Record<string, unknown>[],
    prepareSave: (raw) => ({
      ...raw,
      requiresAuth: Boolean(raw.requiresAuth),
      published: Boolean(raw.published),
    }),
  },
  jobs: {
    collection: 'jobs',
    idPrefix: 'job',
    title: 'Job Openings',
    subtitle: 'Publish open engineering, manufacturing, and sales positions.',
    columns: [
      { key: 'title', label: 'Job Title' },
      { key: 'department', label: 'Department' },
      { key: 'location', label: 'Location' },
      { key: 'published', label: 'Published' },
    ],
    searchFields: ['title', 'department', 'location'],
    defaults: () => ({
      title: '',
      department: 'Production Engineering',
      location: 'Chakan Plant, Pune',
      employmentType: 'Full-time',
      experience: '3 – 6 Years',
      summary: '',
      requirements: [],
      postedDate: new Date().toISOString().slice(0, 10),
      published: true,
    }),
    fields: () => [
      { name: 'title', label: 'Role Title', type: 'text', required: true, maxLength: 140 },
      { name: 'department', label: 'Department', type: 'text', required: true, maxLength: 80 },
      { name: 'location', label: 'Location', type: 'text', required: true, maxLength: 100 },
      {
        name: 'employmentType',
        label: 'Employment Type',
        type: 'select',
        required: true,
        options: [
          { label: 'Full-time', value: 'Full-time' },
          { label: 'Contract', value: 'Contract' },
          { label: 'Internship', value: 'Internship' },
        ],
      },
      { name: 'experience', label: 'Experience Required', type: 'text', required: true, maxLength: 60 },
      { name: 'postedDate', label: 'Posted Date', type: 'date' },
      { name: 'summary', label: 'Role Summary', type: 'textarea', required: true, maxLength: 500 },
      {
        name: 'requirements',
        label: 'Key Requirements (one per line)',
        type: 'lines',
      },
      { name: 'published', label: 'Published', type: 'boolean' },
    ],
    fetchAll: async () => (await getJobs(false)) as unknown as Record<string, unknown>[],
    prepareSave: (raw) => ({
      ...raw,
      requirements: Array.isArray(raw.requirements)
        ? raw.requirements.filter(Boolean).slice(0, 20)
        : [],
      published: Boolean(raw.published),
    }),
  },
};

export const AdminCrudManager: React.FC<{ moduleKey: CrudModuleKey }> = ({ moduleKey }) => {
  const config = MODULE_CONFIGS[moduleKey];
  const { refreshSiteData } = useSiteData();

  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Record<string, unknown> | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await config.fetchAll();
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load items.');
    } finally {
      setLoading(false);
    }
  }, [config]);

  useEffect(() => {
    void loadItems();
  }, [loadItems]);

  const extraOptions = useMemo<Record<string, { label: string; value: string }[]>>(() => {
    const options: Record<string, { label: string; value: string }[]> = {};
    if (moduleKey === 'productCategories') {
      options.parentCategories = items
        .filter((i) => !i.parentId && i.id !== editing?.id)
        .map((i) => ({ label: String(i.name), value: String(i.id) }));
    }
    return options;
  }, [moduleKey, items, editing]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      config.searchFields.some((f) => String(item[f] || '').toLowerCase().includes(q))
    );
  }, [items, search, config.searchFields]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setError(null);
    try {
      const payload = config.prepareSave ? config.prepareSave(editing) : editing;
      await saveDocument(config.collection, config.idPrefix, payload as { id?: string });
      setEditing(null);
      await loadItems();
      await refreshSiteData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget?.id) return;
    setDeleting(true);
    try {
      await deleteDocument(config.collection, String(deleteTarget.id));
      setDeleteTarget(null);
      await loadItems();
      await refreshSiteData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setDeleting(false);
    }
  };

  const fields = config.fields(extraOptions);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#0B2A4A]">{config.title}</h1>
          <p className="text-xs text-slate-500 mt-0.5">{config.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setError(null);
            setEditing(config.defaults());
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F28C28] hover:bg-[#D97516] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New</span>
        </button>
      </div>

      {error && (
        <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md">
          {error}
        </div>
      )}

      {/* Search Bar */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${config.title.toLowerCase()}...`}
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
            />
          </div>
          <span className="text-xs text-slate-500 tabular-nums shrink-0">
            {filtered.length} records
          </span>
        </div>

        {loading ? (
          <div className="p-8 text-sm text-slate-500">Loading Firestore records...</div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No records in Firestore yet. Click <strong>Add New</strong> or run{' '}
            <strong>Seed Demo Content</strong> from the Dashboard.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  {config.columns.map((col) => (
                    <th key={col.key} className="py-3 px-5 font-semibold">
                      {col.label}
                    </th>
                  ))}
                  <th className="py-3 px-5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filtered.map((item) => (
                  <tr key={String(item.id)} className="hover:bg-slate-50/75">
                    {config.columns.map((col) => {
                      const val = item[col.key];
                      return (
                        <td key={col.key} className="py-3.5 px-5 text-xs text-slate-700">
                          {typeof val === 'boolean' ? (
                            <span className={val ? 'font-semibold text-emerald-700' : 'text-slate-400'}>
                              {val ? 'Yes' : 'No'}
                            </span>
                          ) : (
                            <span className="tabular-nums">{String(val ?? '—')}</span>
                          )}
                        </td>
                      );
                    })}
                    <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-2">
                      <button
                        type="button"
                        onClick={() => {
                          setError(null);
                          setEditing({ ...item });
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#0B2A4A] bg-slate-100 hover:bg-slate-200 rounded cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 rounded cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-lg shadow-xl my-8 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-[#0B2A4A] text-white">
              <h2 className="font-display text-base font-bold">
                {editing.id ? `Edit ${config.title}` : `New ${config.title}`}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1 text-slate-300 hover:text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSave}
              className="p-6 space-y-4 max-h-[78vh] overflow-y-auto"
            >
              {fields.map((field) => {
                const val = editing[field.name];
                if (field.type === 'boolean') {
                  return (
                    <label
                      key={field.name}
                      className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer pt-1"
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(val)}
                        onChange={(e) =>
                          setEditing({ ...editing, [field.name]: e.target.checked })
                        }
                        className="w-4 h-4 accent-[#0B2A4A]"
                      />
                      <span className="font-medium text-xs">{field.label}</span>
                    </label>
                  );
                }

                if (field.type === 'image' || field.type === 'pdf') {
                  return (
                    <FileUploadField
                      key={field.name}
                      label={field.label}
                      kind={field.type}
                      isProtected={Boolean(editing.requiresAuth)}
                      required={field.required}
                      value={String(val || '')}
                      onChange={(url, meta) => {
                        const patch: Record<string, unknown> = { [field.name]: url };
                        if (meta?.fileSize && 'fileSize' in editing) {
                          patch.fileSize = meta.fileSize;
                        }
                        setEditing({ ...editing, ...patch });
                      }}
                    />
                  );
                }

                if (field.type === 'richtext') {
                  return (
                    <RichTextEditor
                      key={field.name}
                      label={field.label}
                      value={String(val || '')}
                      onChange={(html) => setEditing({ ...editing, [field.name]: html })}
                    />
                  );
                }

                if (field.type === 'lines') {
                  const arr = Array.isArray(val) ? (val as string[]) : [];
                  return (
                    <div key={field.name}>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {field.label}
                      </label>
                      <textarea
                        rows={4}
                        value={arr.join('\n')}
                        onChange={(e) =>
                          setEditing({
                            ...editing,
                            [field.name]: e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
                      />
                    </div>
                  );
                }

                if (field.type === 'select') {
                  return (
                    <div key={field.name}>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {field.label} {field.required && <span className="text-[#F28C28]">*</span>}
                      </label>
                      <select
                        required={field.required}
                        value={String(val ?? '')}
                        onChange={(e) => setEditing({ ...editing, [field.name]: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#0B2A4A]"
                      >
                        {(field.options || []).map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                }

                if (field.type === 'textarea') {
                  return (
                    <div key={field.name}>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {field.label} {field.required && <span className="text-[#F28C28]">*</span>}
                      </label>
                      <textarea
                        rows={4}
                        required={field.required}
                        maxLength={field.maxLength}
                        value={String(val ?? '')}
                        onChange={(e) => setEditing({ ...editing, [field.name]: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
                      />
                    </div>
                  );
                }

                return (
                  <div key={field.name}>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {field.label} {field.required && <span className="text-[#F28C28]">*</span>}
                    </label>
                    <input
                      type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
                      required={field.required}
                      maxLength={field.maxLength}
                      value={String(val ?? '')}
                      onChange={(e) => {
                        const nextVal =
                          field.type === 'number' ? Number(e.target.value) : e.target.value;
                        const patch: Record<string, unknown> = { [field.name]: nextVal };
                        if (
                          (field.name === 'title' || field.name === 'name') &&
                          'slug' in editing &&
                          !editing.id
                        ) {
                          patch.slug = slugify(String(nextVal));
                        }
                        setEditing({ ...editing, ...patch });
                      }}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
                    />
                  </div>
                );
              })}

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-md cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 text-xs font-semibold text-white bg-[#0B2A4A] hover:bg-[#133B66] rounded-md disabled:opacity-50 cursor-pointer"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete ${config.title} Item`}
        message={`Are you sure you want to permanently delete "${String(
          deleteTarget?.title || deleteTarget?.name || deleteTarget?.id || 'this record'
        )}"? This cannot be undone.`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleConfirmDelete()}
      />
    </div>
  );
};

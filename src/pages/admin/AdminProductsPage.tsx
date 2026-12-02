import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import {
  deleteDocument,
  getProductCategories,
  getProducts,
  saveDocument,
  slugify,
} from '../../services/cmsService';
import { useSiteData } from '../../context/SiteDataContext';
import type { Product, ProductCategory, ProductSpec } from '../../types/cms';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { FileUploadField } from '../../components/common/FileUploadField';

const EMPTY_PRODUCT: Omit<Product, 'id'> = {
  title: '',
  slug: '',
  categoryId: '',
  sku: '',
  summary: '',
  description: '',
  gallery: [],
  specs: [{ parameter: 'Material', value: 'SS304 / GPSP', standard: 'ISO 9001' }],
  applications: [],
  brochureUrl: '',
  featured: false,
  published: true,
  seoTitle: '',
  seoDescription: '',
};

export const AdminProductsPage: React.FC = () => {
  const { refreshSiteData } = useSiteData();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<(Omit<Product, 'id'> & { id?: string }) | null>(null);
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [prods, cats] = await Promise.all([getProducts(false), getProductCategories(false)]);
      setProducts(prods);
      setCategories(cats);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const catName = useMemo(() => {
    const map: Record<string, string> = {};
    for (const c of categories) map[c.id] = c.name;
    return map;
  }, [categories]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.sku || '').toLowerCase().includes(q) ||
        (catName[p.categoryId] || '').toLowerCase().includes(q)
    );
  }, [products, search, catName]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setError(null);
    try {
      const payload = {
        ...editing,
        slug: slugify(editing.slug || editing.title),
        gallery: editing.gallery.filter(Boolean).slice(0, 10),
        specs: editing.specs.filter((s) => s.parameter.trim() && s.value.trim()).slice(0, 30),
        applications: (editing.applications || []).filter(Boolean).slice(0, 20),
        updatedAt: new Date().toISOString(),
      };
      await saveDocument('products', 'prod', payload);
      setEditing(null);
      await loadData();
      await refreshSiteData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save product.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteDocument('products', deleteTarget.id);
      setDeleteTarget(null);
      await loadData();
      await refreshSiteData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setDeleting(false);
    }
  };

  const updateSpec = (idx: number, field: keyof ProductSpec, value: string) => {
    if (!editing) return;
    const next = [...editing.specs];
    next[idx] = { ...next[idx], [field]: value };
    setEditing({ ...editing, specs: next });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#0B2A4A]">Products Catalog</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage product specifications, photo galleries, brochure PDFs, and SEO metadata.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setError(null);
            setNewGalleryUrl('');
            setEditing({
              ...EMPTY_PRODUCT,
              categoryId: categories[0]?.id || '',
            });
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F28C28] hover:bg-[#D97516] text-white text-xs font-semibold rounded-md whitespace-nowrap cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>

      {error && (
        <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md">
          {error}
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products by title, SKU, or category..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
            />
          </div>
          <span className="text-xs text-slate-500 tabular-nums">{filtered.length} products</span>
        </div>

        {loading ? (
          <div className="p-8 text-sm text-slate-500">Loading products...</div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No products in Firestore yet. Click Add Product or seed demo data from the Dashboard.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                  <th className="py-3 px-5 font-semibold">Product</th>
                  <th className="py-3 px-5 font-semibold">Category</th>
                  <th className="py-3 px-5 font-semibold">SKU</th>
                  <th className="py-3 px-5 font-semibold">Featured</th>
                  <th className="py-3 px-5 font-semibold">Published</th>
                  <th className="py-3 px-5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {filtered.map((prod) => (
                  <tr key={prod.id} className="hover:bg-slate-50/75">
                    <td className="py-3.5 px-5 font-semibold text-[#0B2A4A]">{prod.title}</td>
                    <td className="py-3.5 px-5 text-slate-600">{catName[prod.categoryId] || '—'}</td>
                    <td className="py-3.5 px-5 font-mono text-slate-600">{prod.sku || '—'}</td>
                    <td className="py-3.5 px-5">{prod.featured ? 'Featured' : 'Standard'}</td>
                    <td className="py-3.5 px-5">
                      <span className={prod.published ? 'text-emerald-700 font-semibold' : 'text-slate-400'}>
                        {prod.published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-2">
                      <button
                        type="button"
                        onClick={() => {
                          setError(null);
                          setNewGalleryUrl('');
                          setEditing({ ...prod });
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 font-semibold text-[#0B2A4A] bg-slate-100 hover:bg-slate-200 rounded cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(prod)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 font-semibold text-red-700 bg-red-50 hover:bg-red-100 rounded cursor-pointer"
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

      {/* Product Editor Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-3xl bg-white border border-slate-200 rounded-lg shadow-xl my-8 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-[#0B2A4A] text-white">
              <h2 className="font-display text-base font-bold">
                {editing.id ? 'Edit Product' : 'Create Product'}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.title}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        title: e.target.value,
                        slug: editing.id ? editing.slug : slugify(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    URL Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.slug}
                    onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
                    className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Category *
                  </label>
                  <select
                    required
                    value={editing.categoryId}
                    onChange={(e) => setEditing({ ...editing, categoryId: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                  >
                    <option value="">Select category...</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.parentId ? `↳ ${c.name}` : c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">SKU</label>
                  <input
                    type="text"
                    value={editing.sku || ''}
                    onChange={(e) => setEditing({ ...editing, sku: e.target.value })}
                    className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Short Summary *
                </label>
                <textarea
                  rows={2}
                  required
                  value={editing.summary}
                  onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Technical Description *
                </label>
                <textarea
                  rows={4}
                  required
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>

              {/* Gallery Manager */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-md space-y-3">
                <div className="text-xs font-bold text-[#0B2A4A]">Product Image Gallery</div>
                <FileUploadField
                  label="Add Gallery Image"
                  kind="image"
                  value={newGalleryUrl}
                  onChange={(url) => {
                    if (url && !editing.gallery.includes(url)) {
                      setEditing({ ...editing, gallery: [...editing.gallery, url] });
                      setNewGalleryUrl('');
                    } else {
                      setNewGalleryUrl(url);
                    }
                  }}
                />
                {newGalleryUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditing({ ...editing, gallery: [...editing.gallery, newGalleryUrl] });
                      setNewGalleryUrl('');
                    }}
                    className="px-3 py-1.5 text-xs font-semibold bg-[#0B2A4A] text-white rounded cursor-pointer"
                  >
                    Append URL to Gallery
                  </button>
                )}
                {editing.gallery.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 pt-2">
                    {editing.gallery.map((url, idx) => (
                      <div
                        key={`${url}-${idx}`}
                        className="relative border border-slate-200 rounded overflow-hidden bg-white"
                      >
                        <img
                          src={url}
                          alt={`Gallery ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-20 object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              ...editing,
                              gallery: editing.gallery.filter((_, i) => i !== idx),
                            })
                          }
                          className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded cursor-pointer"
                          aria-label="Remove image"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Specifications Table Editor */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-md space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold text-[#0B2A4A]">Technical Specifications</div>
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        specs: [...editing.specs, { parameter: '', value: '', standard: '' }],
                      })
                    }
                    className="text-xs font-semibold text-[#F28C28] hover:underline cursor-pointer"
                  >
                    + Add Specification Row
                  </button>
                </div>
                {editing.specs.map((spec, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                    <input
                      type="text"
                      placeholder="Parameter"
                      value={spec.parameter}
                      onChange={(e) => updateSpec(idx, 'parameter', e.target.value)}
                      className="sm:col-span-4 px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white"
                    />
                    <input
                      type="text"
                      placeholder="Value"
                      value={spec.value}
                      onChange={(e) => updateSpec(idx, 'value', e.target.value)}
                      className="sm:col-span-4 px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white"
                    />
                    <input
                      type="text"
                      placeholder="Standard"
                      value={spec.standard || ''}
                      onChange={(e) => updateSpec(idx, 'standard', e.target.value)}
                      className="sm:col-span-3 px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({
                          ...editing,
                          specs: editing.specs.filter((_, i) => i !== idx),
                        })
                      }
                      className="sm:col-span-1 text-red-600 hover:text-red-800 p-1 cursor-pointer"
                      aria-label="Remove row"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <FileUploadField
                label="Product Brochure PDF"
                kind="pdf"
                value={editing.brochureUrl || ''}
                onChange={(url) => setEditing({ ...editing, brochureUrl: url })}
              />

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Industrial Applications (one per line)
                </label>
                <textarea
                  rows={3}
                  value={(editing.applications || []).join('\n')}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      applications: e.target.value
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>

              <div className="flex flex-wrap gap-6 pt-1">
                <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.featured}
                    onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                    className="w-4 h-4 accent-[#0B2A4A]"
                  />
                  <span>Featured on Homepage</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.published}
                    onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                    className="w-4 h-4 accent-[#0B2A4A]"
                  />
                  <span>Published</span>
                </label>
              </div>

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
                  className="px-5 py-2 text-xs font-semibold text-white bg-[#0B2A4A] hover:bg-[#133B66] rounded-md cursor-pointer"
                >
                  {saving ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Product"
        message={`Permanently delete "${deleteTarget?.title}" from the catalog?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleDelete()}
      />
    </div>
  );
};

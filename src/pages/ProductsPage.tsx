import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/common/SeoHead';
import { SafeImage } from '../components/common/SafeImage';

export const ProductsPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const { categories, products } = useSiteData();
  const [search, setSearch] = useState('');

  const activeCategory = useMemo(
    () => (categorySlug ? categories.find((c) => c.slug === categorySlug) : undefined),
    [categories, categorySlug]
  );

  const nestedCategories = useMemo(() => {
    const roots = categories.filter((c) => !c.parentId);
    return roots.map((root) => ({
      ...root,
      children: categories.filter((c) => c.parentId === root.id),
    }));
  }, [categories]);

  const matchingCategoryIds = useMemo(() => {
    if (!activeCategory) return null;
    const childIds = categories.filter((c) => c.parentId === activeCategory.id).map((c) => c.id);
    return new Set([activeCategory.id, ...childIds]);
  }, [activeCategory, categories]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (matchingCategoryIds && !matchingCategoryIds.has(p.categoryId)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        (p.sku || '').toLowerCase().includes(q)
      );
    });
  }, [products, matchingCategoryIds, search]);

  const categoryNameById = useMemo(() => {
    const lookup: Record<string, string> = {};
    for (const c of categories) lookup[c.id] = c.name;
    return lookup;
  }, [categories]);

  return (
    <div>
      <SeoHead
        title={activeCategory ? `${activeCategory.name} | TSPL Products` : 'Products Catalog | TSPL'}
        description={
          activeCategory?.description ||
          'Browse TSPL precision sheet metal enclosures, UL fire-rated industrial steel doors, and ISO modular cleanroom systems.'
        }
      />

      <section className="bg-[#0B2A4A] text-white py-14">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="text-xs text-slate-300 mb-3">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-white">
              Products
            </Link>
            {activeCategory && (
              <>
                <span className="mx-2">/</span>
                <span className="text-[#F28C28]">{activeCategory.name}</span>
              </>
            )}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            {activeCategory ? activeCategory.name : 'Engineered Industrial Products'}
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base">
            {activeCategory?.description ||
              'Explore our full line of modular cleanroom envelopes, fire-rated & acoustic steel doors, and CNC sheet metal enclosures.'}
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#F7F9FC]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Category Filter Sidebar */}
          <aside className="lg:col-span-3 space-y-5">
            <div className="bg-white border border-slate-200 rounded-lg p-5">
              <div className="relative mb-5">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search SKU or product..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A]"
                />
              </div>

              <h2 className="font-display text-xs font-bold text-slate-500 tracking-wide mb-3">
                Product Divisions
              </h2>
              <div className="space-y-2">
                <Link
                  to="/products"
                  className={`block px-3 py-2 rounded-md text-sm transition-colors ${
                    !activeCategory
                      ? 'bg-[#0B2A4A] text-white font-semibold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  All Products ({products.length})
                </Link>

                {nestedCategories.map((root) => (
                  <div key={root.id} className="space-y-1 pt-1">
                    <Link
                      to={`/products/category/${root.slug}`}
                      className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        activeCategory?.id === root.id
                          ? 'bg-[#0B2A4A] text-white font-semibold'
                          : 'text-[#0B2A4A] hover:bg-slate-100'
                      }`}
                    >
                      {root.name}
                    </Link>
                    {root.children.map((sub) => (
                      <Link
                        key={sub.id}
                        to={`/products/category/${sub.slug}`}
                        className={`block pl-6 pr-3 py-1.5 rounded-md text-xs transition-colors ${
                          activeCategory?.id === sub.id
                            ? 'bg-[#F28C28]/15 text-[#0B2A4A] font-semibold'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-5 text-xs text-slate-500">
              <span>
                Showing <strong className="text-slate-800 tabular-nums">{filteredProducts.length}</strong>{' '}
                products
              </span>
              {activeCategory && (
                <Link to="/products" className="text-[#F28C28] font-semibold hover:underline">
                  Clear category filter
                </Link>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-lg p-12 text-center">
                <p className="text-slate-600 text-sm mb-4">
                  No products matched your current search or category filter.
                </p>
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="px-4 py-2 text-xs font-semibold bg-[#0B2A4A] text-white rounded-md cursor-pointer"
                >
                  Reset Search
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Link
                    key={product.id}
                    to={`/products/${product.slug}`}
                    className="group bg-white border border-slate-200 rounded-lg overflow-hidden hover:border-[#0B2A4A] transition-colors flex flex-col"
                  >
                    <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                      <SafeImage
                        src={product.gallery[0]}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="text-xs text-slate-500 mb-1.5">
                        {categoryNameById[product.categoryId] || 'Division'}
                        {product.sku && (
                          <>
                            <span className="mx-1.5" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-mono">{product.sku}</span>
                          </>
                        )}
                      </div>
                      <h2 className="font-display text-lg font-bold text-[#0B2A4A] group-hover:text-[#F28C28] transition-colors mb-2">
                        {product.title}
                      </h2>
                      <p className="text-xs text-slate-600 leading-relaxed flex-1 mb-4">
                        {product.summary}
                      </p>
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0B2A4A]">
                        <span>View Specs &amp; Enquire</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#F28C28]" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, FileText, Lock, Unlock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getDownloads } from '../services/cmsService';
import { SEED_DOWNLOADS } from '../data/seedData';
import type { DownloadItem } from '../types/cms';
import { SeoHead } from '../components/common/SeoHead';

export const DownloadsPage: React.FC = () => {
  const { user, loading: authLoading } = useAuth();
  const [items, setItems] = useState<DownloadItem[]>(SEED_DOWNLOADS);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');

  useEffect(() => {
    if (authLoading) return;
    let active = true;
    setLoading(true);
    void getDownloads(Boolean(user), false).then((docs) => {
      if (!active) return;
      // Show public downloads plus locked preview list from seed if unauthenticated so visitors know partner docs exist
      if (!user) {
        const publicIds = new Set(docs.map((d) => d.id));
        const lockedPreviews = SEED_DOWNLOADS.filter(
          (s) => s.requiresAuth && !publicIds.has(s.id)
        );
        setItems([...docs, ...lockedPreviews]);
      } else {
        setItems(docs);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [user, authLoading]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((i) => i.category)));
    return ['All', ...unique];
  }, [items]);

  const filtered = useMemo(
    () => (category === 'All' ? items : items.filter((i) => i.category === category)),
    [items, category]
  );

  return (
    <div>
      <SeoHead
        title="Technical Downloads & CAD Brochures | TSPL"
        description="Download TSPL corporate profiles, cleanroom catalogs, fire door guides, BIM/AutoCAD packs, and ISO/UL compliance dossiers."
      />

      <section className="bg-[#0B2A4A] text-white py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-xs text-slate-300 mb-3">
              <Link to="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-[#F28C28]">Downloads</span>
            </div>
            <h1 className="font-display text-4xl font-extrabold tracking-tight mb-3">
              Technical Library &amp; Downloads
            </h1>
            <p className="text-slate-300 max-w-2xl">
              Product catalogs, engineering specifications, CAD detail drawings, and audit
              compliance certificates. Sign in to unlock partner-only CAD packs and test dossiers.
            </p>
          </div>
          {!user && (
            <Link
              to="/login?redirect=/downloads"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F28C28] hover:bg-[#D97516] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Lock className="w-4 h-4" />
              Sign In to Unlock Protected Files
            </Link>
          )}
        </div>
      </section>

      <section className="py-14 bg-[#F7F9FC]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg w-fit mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-white text-[#0B2A4A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B2A4A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-36 bg-white border border-slate-200 rounded-lg animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((item) => {
                const locked = item.requiresAuth && !user;
                return (
                  <article
                    key={item.id}
                    className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                        <span>
                          {item.category}
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-mono">{item.fileType}</span>
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-mono tabular-nums">{item.fileSize}</span>
                        </span>
                        {item.requiresAuth && (
                          <span
                            className={`inline-flex items-center gap-1 font-semibold ${
                              locked ? 'text-[#F28C28]' : 'text-emerald-700'
                            }`}
                          >
                            {locked ? (
                              <>
                                <Lock className="w-3.5 h-3.5" />
                                Login Required
                              </>
                            ) : (
                              <>
                                <Unlock className="w-3.5 h-3.5" />
                                Unlocked
                              </>
                            )}
                          </span>
                        )}
                      </div>
                      <h2 className="font-display text-lg font-bold text-[#0B2A4A] flex items-start gap-2.5 mb-2">
                        <FileText className="w-5 h-5 text-[#F28C28] shrink-0 mt-0.5" />
                        <span>{item.title}</span>
                      </h2>
                      {item.description && (
                        <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                      )}
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      {locked ? (
                        <Link
                          to="/login?redirect=/downloads"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-[#0B2A4A] text-xs font-semibold rounded-md transition-colors"
                        >
                          <Lock className="w-3.5 h-3.5 text-[#F28C28]" />
                          Sign in to Download
                        </Link>
                      ) : (
                        <a
                          href={item.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-[#0B2A4A] hover:bg-[#133B66] text-white text-xs font-semibold rounded-md transition-colors"
                        >
                          <Download className="w-3.5 h-3.5 text-[#F28C28]" />
                          Download Document
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

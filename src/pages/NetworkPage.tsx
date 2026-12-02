import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/common/SeoHead';

export const NetworkPage: React.FC = () => {
  const { network } = useSiteData();
  const [regionFilter, setRegionFilter] = useState<string>('All');

  const regions = useMemo(() => {
    const unique = Array.from(new Set(network.map((n) => n.region)));
    return ['All', ...unique];
  }, [network]);

  const filtered = useMemo(() => {
    if (regionFilter === 'All') return network;
    return network.filter((n) => n.region === regionFilter);
  }, [network, regionFilter]);

  return (
    <div>
      <SeoHead
        title="Global & Domestic Network | TSPL"
        description="Locate TSPL manufacturing plants, regional sales offices, service hubs, and export desks across India, MENA, and Europe."
      />

      <section className="bg-[#0B2A4A] text-white py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="text-xs text-slate-300 mb-3">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#F28C28]">Network</span>
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight mb-3">
            Manufacturing &amp; Sales Network
          </h1>
          <p className="text-slate-300 max-w-2xl">
            Regional engineering offices, service centers, and international export desks ensuring
            responsive technical coordination worldwide.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#F7F9FC]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg w-fit mb-8">
            {regions.map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => setRegionFilter(reg)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  regionFilter === reg
                    ? 'bg-white text-[#0B2A4A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B2A4A]'
                }`}
              >
                {reg}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((loc) => (
              <article
                key={loc.id}
                className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-[#F28C28]">{loc.type}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>
                      {loc.city}, {loc.country}
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#0B2A4A] mb-3">{loc.name}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed flex items-start gap-2 mb-4">
                    <MapPin className="w-4 h-4 text-[#0B2A4A] shrink-0 mt-0.5" />
                    <span>{loc.address}</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  {loc.phone && (
                    <a
                      href={`tel:${loc.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-2 hover:text-[#0B2A4A] tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#F28C28]" />
                      <span>{loc.phone}</span>
                    </a>
                  )}
                  {loc.email && (
                    <a
                      href={`mailto:${loc.email}`}
                      className="flex items-center gap-2 hover:text-[#0B2A4A]"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#F28C28]" />
                      <span>{loc.email}</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

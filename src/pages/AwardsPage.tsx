import React from 'react';
import { Link } from 'react-router-dom';
import { Award } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/common/SeoHead';
import { SafeImage } from '../components/common/SafeImage';

export const AwardsPage: React.FC = () => {
  const { awards } = useSiteData();

  return (
    <div>
      <SeoHead
        title="Awards & Certifications | TSPL"
        description="ISO 9001:2015, ISO 14001, UL 10C fire door certifications, and export excellence awards earned by TSPL."
      />

      <section className="bg-[#0B2A4A] text-white py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="text-xs text-slate-300 mb-3">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#F28C28]">Awards &amp; Certifications</span>
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight mb-3">
            Awards, Listings &amp; Certifications
          </h1>
          <p className="text-slate-300 max-w-2xl">
            Independent third-party accreditations and industry honors validating TSPL’s safety,
            quality, and export track record.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F7F9FC]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {awards.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
            >
              {item.imageUrl && (
                <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2 tabular-nums">
                  <span>{item.category || 'Certification'}</span>
                  <span className="font-mono font-semibold text-[#F28C28]">{item.year}</span>
                </div>
                <h2 className="font-display text-lg font-bold text-[#0B2A4A] mb-1.5">
                  {item.title}
                </h2>
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 mb-3">
                  <Award className="w-3.5 h-3.5 text-[#F28C28] shrink-0" />
                  <span>{item.issuer}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed flex-1">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

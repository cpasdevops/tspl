import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/common/SeoHead';

export const MilestonesPage: React.FC = () => {
  const { milestones } = useSiteData();

  return (
    <div>
      <SeoHead
        title="Corporate Milestones & Heritage | TSPL"
        description="Explore TSPL's 28-year manufacturing timeline from our 1998 Pune workshop to automated CNC facilities serving 32 export countries."
      />

      <section className="bg-[#0B2A4A] text-white py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="text-xs text-slate-300 mb-3">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span>Corporate</span>
            <span className="mx-2">/</span>
            <span className="text-[#F28C28]">Milestones</span>
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight mb-3">
            Our Manufacturing Journey
          </h1>
          <p className="text-slate-300 max-w-2xl">
            Nearly three decades of disciplined capital investment in precision sheet metal,
            certified door engineering, and modular cleanroom fabrication.
          </p>
        </div>
      </section>

      <section className="py-18 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="relative space-y-10 before:absolute before:left-[19px] sm:before:left-[95px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
            {milestones.map((item) => (
              <div key={item.id} className="relative flex flex-col sm:flex-row gap-4 sm:gap-10 pl-12 sm:pl-0">
                <div className="sm:w-20 sm:text-right shrink-0">
                  <span className="font-mono text-lg font-bold text-[#F28C28] tabular-nums">
                    {item.year}
                  </span>
                </div>
                <div
                  className="absolute left-[13px] sm:left-[89px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#0B2A4A] ring-4 ring-white border-2 border-[#F28C28]"
                  aria-hidden="true"
                />
                <div className="flex-1 bg-[#F7F9FC] border border-slate-200 rounded-lg p-6">
                  {item.metric && (
                    <div className="text-xs font-mono text-slate-500 mb-1.5">{item.metric}</div>
                  )}
                  <h2 className="font-display text-xl font-bold text-[#0B2A4A] mb-2">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/common/SeoHead';
import { SafeImage } from '../components/common/SafeImage';

export const TeamPage: React.FC = () => {
  const { team } = useSiteData();

  return (
    <div>
      <SeoHead
        title="Leadership & Engineering Team | TSPL"
        description="Meet the mechanical engineers, cleanroom specialists, and operations leaders driving TSPL manufacturing excellence."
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
            <span className="text-[#F28C28]">Leadership Team</span>
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight mb-3">
            Leadership &amp; Engineering Team
          </h1>
          <p className="text-slate-300 max-w-2xl">
            Experienced engineers and operational directors accountable for design precision,
            regulatory compliance, and global project delivery.
          </p>
        </div>
      </section>

      <section className="py-18 bg-[#F7F9FC]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {team.map((member) => {
            const initials = member.name
              .split(' ')
              .map((n) => n[0])
              .slice(0, 2)
              .join('')
              .toUpperCase();
            return (
              <article
                key={member.id}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
              >
                <div className="p-6 flex items-center gap-4 border-b border-slate-100">
                  {member.photoUrl ? (
                    <div className="w-16 h-16 rounded-md overflow-hidden shrink-0 border border-slate-200">
                      <SafeImage
                        src={member.photoUrl}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-16 h-16 rounded-md bg-[#0B2A4A] text-white font-display font-bold text-lg flex items-center justify-center shrink-0 border-b-2 border-[#F28C28]">
                      {initials}
                    </div>
                  )}
                  <div className="min-w-0">
                    <h2 className="font-display text-lg font-bold text-[#0B2A4A] truncate">
                      {member.name}
                    </h2>
                    <div className="text-xs font-semibold text-[#F28C28] mt-0.5">{member.role}</div>
                    <div className="text-xs text-slate-500 mt-1">
                      {member.department}
                      {member.experience && (
                        <>
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                          <span>{member.experience}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="p-6 flex-1">
                  <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

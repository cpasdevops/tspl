import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, Factory } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { INDUSTRIES_SERVED, MEDIA } from '../data/seedData';
import { SafeImage } from '../components/common/SafeImage';
import { SeoHead } from '../components/common/SeoHead';
import { AnimatedCounter } from '../components/home/AnimatedCounter';

export const HomePage: React.FC = () => {
  const { settings, heroSlides, products, categories, clients, news } = useSiteData();
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = heroSlides.length > 0 ? heroSlides : [];

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const featuredProducts = useMemo(() => {
    const feat = products.filter((p) => p.featured);
    return (feat.length > 0 ? feat : products).slice(0, 4);
  }, [products]);

  const categoryNameById = useMemo(() => {
    const lookup: Record<string, string> = {};
    for (const c of categories) lookup[c.id] = c.name;
    return lookup;
  }, [categories]);

  const latestNews = news.slice(0, 3);
  const currentSlide = slides[activeSlide] || slides[0];

  return (
    <div>
      <SeoHead
        title={`${settings.companyName} – Precision Sheet Metal, Industrial Doors & Cleanrooms`}
        description="ISO 9001:2015 certified manufacturer of precision CNC sheet metal enclosures, fire-rated steel doors, and modular ISO clean room systems."
      />

      {/* 1. Full-Width Industrial Hero Slider */}
      <section className="relative bg-[#071D35] overflow-hidden min-h-[540px] lg:min-h-[620px] flex items-center">
        {currentSlide && (
          <>
            <div className="absolute inset-0">
              <SafeImage
                src={currentSlide.imageUrl}
                alt={currentSlide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#071D35]/95 via-[#0B2A4A]/80 to-[#0B2A4A]/35" />
            </div>

            <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-6 py-20 lg:py-28">
              <div className="max-w-2xl">
                {currentSlide.eyebrow && (
                  <p className="text-xs sm:text-sm font-semibold text-[#F28C28] tracking-wide mb-3">
                    {currentSlide.eyebrow}
                  </p>
                )}
                <h1 className="font-display font-extrabold text-white text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.1] tracking-tight text-balance mb-5">
                  {currentSlide.title}
                </h1>
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-8 max-w-xl">
                  {currentSlide.subtitle}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to={currentSlide.ctaLink || '/products'}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#F28C28] hover:bg-[#D97516] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>{currentSlide.ctaLabel || 'Explore Products'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/downloads"
                    className="inline-flex items-center gap-2 px-5 py-3 text-white/95 hover:text-white border border-white/30 hover:border-white/60 text-sm font-medium rounded-md transition-colors whitespace-nowrap"
                  >
                    Download Brochure
                  </Link>
                </div>
              </div>
            </div>

            {slides.length > 1 && (
              <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-6 pb-8 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View slide ${idx + 1}: ${s.title}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeSlide
                          ? 'w-10 bg-[#F28C28]'
                          : 'w-4 bg-white/35 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
                    }
                    aria-label="Previous slide"
                    className="w-10 h-10 rounded-md border border-white/25 bg-[#071D35]/60 text-white hover:bg-[#0B2A4A] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                    aria-label="Next slide"
                    className="w-10 h-10 rounded-md border border-white/25 bg-[#071D35]/60 text-white hover:bg-[#0B2A4A] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>

      {/* 2. Company Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#F28C28] tracking-wide mb-2">
              About {settings.companyName}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2A4A] tracking-tight text-balance mb-5">
              Vertically Integrated Precision Manufacturing Since 1998
            </h2>
            <p className="text-slate-600 leading-7 mb-4">
              {settings.legalName} designs and fabricates tight-tolerance sheet metal enclosures,
              certified fire-rated steel doors, and cGMP modular cleanroom systems across 240,000
              sq. ft. of automated production floor in Pune.
            </p>
            <p className="text-slate-600 leading-7 mb-7">
              From 3D CAD design-for-manufacturability through 12 kW fiber laser blanking, robotic
              welding, 7-tank zirconium pretreatment, and Mitutoyo CMM inspection, every critical
              process stays under one roof for predictable lead times and traceable quality.
            </p>
            <div className="grid grid-cols-3 gap-6 py-5 border-y border-slate-200 mb-7">
              <div>
                <div className="font-mono text-lg font-bold text-[#0B2A4A] tabular-nums">
                  ±0.1 mm
                </div>
                <div className="text-xs text-slate-500 mt-0.5">CNC Laser Repeatability</div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-[#0B2A4A] tabular-nums">
                  180 min
                </div>
                <div className="text-xs text-slate-500 mt-0.5">UL 10C Fire Resistance</div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold text-[#0B2A4A] tabular-nums">
                  ISO Class 5
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Cleanroom Envelopes</div>
              </div>
            </div>
            <div>
              <Link
                to="/corporate/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2A4A] hover:text-[#F28C28] transition-colors"
              >
                <span>Read Corporate Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[340px] rounded-lg overflow-hidden border border-slate-200">
              <SafeImage
                src={MEDIA.qualityLab}
                alt="TSPL Metrology and Quality Assurance Laboratory"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Infrastructure & Quality Showcase Cards */}
      <section className="py-18 bg-[#F7F9FC] border-y border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#F28C28] mb-2">
              Manufacturing Backbone
            </p>
            <h2 className="font-display text-3xl font-bold text-[#0B2A4A] tracking-tight">
              Infrastructure &amp; Quality Governance
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <article className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
              <div className="aspect-[16/9] overflow-hidden">
                <SafeImage
                  src={MEDIA.heroCnc}
                  alt="TSPL Automated CNC Fiber Laser Infrastructure"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <Factory className="w-4 h-4 text-[#F28C28]" />
                  <span>Unit 1 &amp; Unit 2 · Chakan MIDC</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0B2A4A] mb-3">
                  Automated CNC Infrastructure
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
                  12 kW fiber laser cells with 24-pallet storage towers, 8 synchronized CNC press
                  brakes up to 400T, continuous PUF/PIR panel lines, and dedicated stainless steel
                  fabrication bays.
                </p>
                <div className="flex items-center gap-6 pt-4 border-t border-slate-100">
                  <Link
                    to="/infrastructure"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2A4A] hover:text-[#F28C28]"
                  >
                    Explore Infrastructure <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/facilities"
                    className="text-sm font-medium text-slate-600 hover:text-[#0B2A4A]"
                  >
                    Finishing Facilities
                  </Link>
                </div>
              </div>
            </article>

            <article className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
              <div className="aspect-[16/9] overflow-hidden">
                <SafeImage
                  src={MEDIA.qualityLab}
                  alt="TSPL Quality Assurance & CMM Inspection Lab"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <ShieldCheck className="w-4 h-4 text-[#F28C28]" />
                  <span>ISO 9001:2015 · ISO 14001 · ISO 45001</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0B2A4A] mb-3">
                  Quality Assurance &amp; Metrology
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
                  Climate-controlled Mitutoyo 3D CMM verification, 1,000-hour ASTM B117 salt spray
                  testing, cleanroom differential pressure leakage rigs, and full IQ/OQ/PPAP
                  traceability dossiers.
                </p>
                <div className="flex items-center gap-6 pt-4 border-t border-slate-100">
                  <Link
                    to="/quality"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2A4A] hover:text-[#F28C28]"
                  >
                    Inspect Quality Standards <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/awards"
                    className="text-sm font-medium text-slate-600 hover:text-[#0B2A4A]"
                  >
                    Certifications &amp; Awards
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#F28C28] mb-2">Product Divisions</p>
              <h2 className="font-display text-3xl font-bold text-[#0B2A4A] tracking-tight">
                Featured Engineered Products
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2A4A] hover:text-[#F28C28] whitespace-nowrap"
            >
              View Full Catalog <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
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
                    {categoryNameById[product.categoryId] || 'Industrial'}
                    {product.sku && (
                      <>
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono">{product.sku}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0B2A4A] group-hover:text-[#F28C28] transition-colors mb-2">
                    {product.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 flex-1">
                    {product.summary}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-[#0B2A4A] flex items-center justify-between">
                    <span>Specifications &amp; Brochure</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F28C28]" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Animated Stats Counters */}
      <section className="py-18 bg-[#0B2A4A] text-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {(settings.stats || []).map((stat, idx) => (
              <div
                key={stat.label}
                className={`${idx > 0 ? 'lg:border-l lg:border-white/15 lg:pl-8' : ''}`}
              >
                <div className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm font-semibold text-[#F28C28] mt-2">{stat.label}</div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{stat.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Industries We Serve */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#F28C28] mb-2">Sector Expertise</p>
            <h2 className="font-display text-3xl font-bold text-[#0B2A4A] tracking-tight mb-3">
              Industries We Serve
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Engineered compliance across mission-critical regulated and heavy industrial sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES_SERVED.map((ind, idx) => (
              <div
                key={ind.name}
                className="p-6 bg-[#F7F9FC] border border-slate-200 rounded-lg flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-slate-500 mb-2">
                    0{idx + 1}. <span className="mx-1">·</span> {ind.metric}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B2A4A] mb-2">{ind.name}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{ind.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Client Logo Carousel */}
      <section className="py-14 bg-[#F7F9FC] border-y border-slate-200 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#F28C28] mb-1">Trusted By Industry Leaders</p>
            <h2 className="font-display text-2xl font-bold text-[#0B2A4A]">
              Selected Enterprise &amp; OEM Partners
            </h2>
          </div>
          <Link to="/exports" className="text-xs font-semibold text-slate-600 hover:text-[#0B2A4A]">
            Global Export Footprint &rarr;
          </Link>
        </div>

        <div className="relative overflow-hidden">
          <div className="animate-tspl-marquee gap-6 px-4">
            {[...clients, ...clients].map((client, idx) => (
              <div
                key={`${client.id}-${idx}`}
                className="w-60 shrink-0 bg-white border border-slate-200 rounded-md px-5 py-4 flex flex-col justify-center"
              >
                {client.logoUrl ? (
                  <img
                    src={client.logoUrl}
                    alt={client.name}
                    referrerPolicy="no-referrer"
                    className="h-9 w-auto object-contain mb-1.5"
                  />
                ) : (
                  <div className="font-display text-sm font-bold text-[#0B2A4A] truncate">
                    {client.name}
                  </div>
                )}
                <div className="text-xs text-slate-500 truncate">{client.sector}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Latest News */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#F28C28] mb-2">News &amp; Announcements</p>
              <h2 className="font-display text-3xl font-bold text-[#0B2A4A] tracking-tight">
                Latest from TSPL
              </h2>
            </div>
            <Link
              to="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2A4A] hover:text-[#F28C28]"
            >
              All Press Releases <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {latestNews.map((article) => (
              <Link
                key={article.id}
                to={`/news/${article.slug}`}
                className="group border border-slate-200 rounded-lg overflow-hidden hover:border-[#0B2A4A] transition-colors flex flex-col"
              >
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                  <SafeImage
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs text-slate-500 mb-2 tabular-nums">
                    {article.category}
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    {article.publishedDate}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B2A4A] group-hover:text-[#F28C28] transition-colors mb-2 leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 flex-1">
                    {article.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Enquiry CTA Band */}
      <section className="bg-[#0B2A4A] py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-white tracking-tight text-balance mb-3">
              Ready to discuss your cleanroom, fire-door, or OEM fabrication requirements?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Send your CAD drawings, BOQ schedule, or project specifications to our engineering
              desk for a detailed DFM review and commercial quotation within 24 hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F28C28] hover:bg-[#D97516] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
            >
              Request Engineering Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/downloads"
              className="inline-flex items-center px-5 py-3.5 border border-white/25 text-white hover:bg-white/10 text-sm font-medium rounded-md transition-colors whitespace-nowrap"
            >
              Technical Downloads
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

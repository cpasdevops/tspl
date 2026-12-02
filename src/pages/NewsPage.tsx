import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { SeoHead } from '../components/common/SeoHead';
import { SafeImage } from '../components/common/SafeImage';

export const NewsPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const { news } = useSiteData();

  if (slug) {
    const article = news.find((n) => n.slug === slug);
    if (!article) {
      return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
          <h1 className="font-display text-3xl font-bold text-[#0B2A4A] mb-3">
            Article Not Found
          </h1>
          <Link to="/news" className="text-sm font-semibold text-[#F28C28] hover:underline">
            &larr; Back to Newsroom
          </Link>
        </div>
      );
    }

    return (
      <div>
        <SeoHead
          title={`${article.title} | TSPL News`}
          description={article.summary}
          ogType="article"
        />
        <article className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
          <Link
            to="/news"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0B2A4A] mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to All News
          </Link>
          <div className="text-xs text-slate-500 mb-3 tabular-nums">
            <span className="font-semibold text-[#F28C28]">{article.category}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>Published {article.publishedDate}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B2A4A] tracking-tight leading-tight mb-6">
            {article.title}
          </h1>
          {article.imageUrl && (
            <div className="aspect-[16/9] rounded-lg overflow-hidden border border-slate-200 mb-8">
              <SafeImage
                src={article.imageUrl}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <p className="text-lg text-slate-700 font-medium leading-relaxed mb-6">
            {article.summary}
          </p>
          <div className="text-slate-600 leading-8 whitespace-pre-line">{article.content}</div>
        </article>
      </div>
    );
  }

  return (
    <div>
      <SeoHead
        title="News & Press Releases | TSPL"
        description="Read the latest TSPL manufacturing announcements, plant expansions, UL/ISO certification updates, and turnkey project milestones."
      />

      <section className="bg-[#0B2A4A] text-white py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="text-xs text-slate-300 mb-3">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#F28C28]">News</span>
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight mb-3">
            Newsroom &amp; Announcements
          </h1>
          <p className="text-slate-300 max-w-2xl">
            Updates from our manufacturing plants, regulatory test laboratories, and global project
            teams.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F7F9FC]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          {news.map((article) => (
            <Link
              key={article.id}
              to={`/news/${article.slug}`}
              className="group bg-white border border-slate-200 rounded-lg overflow-hidden hover:border-[#0B2A4A] transition-colors flex flex-col"
            >
              <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                <SafeImage
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs text-slate-500 mb-2 tabular-nums">
                  <span className="font-semibold text-[#F28C28]">{article.category}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{article.publishedDate}</span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#0B2A4A] group-hover:text-[#F28C28] transition-colors mb-3">
                  {article.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-4">
                  {article.summary}
                </p>
                <div className="text-xs font-semibold text-[#0B2A4A] inline-flex items-center gap-1.5">
                  Read Full Release <ArrowRight className="w-3.5 h-3.5 text-[#F28C28]" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

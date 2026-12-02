import React, { useMemo } from 'react';

const ALLOWED_TAGS = new Set([
  'H2',
  'H3',
  'H4',
  'P',
  'UL',
  'OL',
  'LI',
  'STRONG',
  'B',
  'EM',
  'I',
  'A',
  'BR',
  'BLOCKQUOTE',
]);

function renderSanitizedNode(node: ChildNode, key: string): React.ReactNode {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.textContent;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) {
    return null;
  }

  const el = node as HTMLElement;
  const tag = el.tagName.toUpperCase();
  const children = Array.from(el.childNodes).map((child, idx) =>
    renderSanitizedNode(child, `${key}-${idx}`)
  );

  if (!ALLOWED_TAGS.has(tag)) {
    return <React.Fragment key={key}>{children}</React.Fragment>;
  }

  switch (tag) {
    case 'H2':
      return (
        <h2 key={key} className="text-2xl font-bold text-[#0B2A4A] mt-8 mb-3 font-display">
          {children}
        </h2>
      );
    case 'H3':
      return (
        <h3 key={key} className="text-lg font-bold text-[#0B2A4A] mt-6 mb-2.5 font-display">
          {children}
        </h3>
      );
    case 'H4':
      return (
        <h4 key={key} className="text-base font-semibold text-slate-900 mt-5 mb-2 font-display">
          {children}
        </h4>
      );
    case 'P':
      return (
        <p key={key} className="text-slate-600 leading-7 mb-4">
          {children}
        </p>
      );
    case 'UL':
      return (
        <ul key={key} className="list-disc pl-6 space-y-2 mb-5 text-slate-600 leading-7">
          {children}
        </ul>
      );
    case 'OL':
      return (
        <ol key={key} className="list-decimal pl-6 space-y-2 mb-5 text-slate-600 leading-7">
          {children}
        </ol>
      );
    case 'LI':
      return <li key={key}>{children}</li>;
    case 'STRONG':
    case 'B':
      return (
        <strong key={key} className="font-semibold text-slate-900">
          {children}
        </strong>
      );
    case 'EM':
    case 'I':
      return (
        <em key={key} className="italic">
          {children}
        </em>
      );
    case 'BLOCKQUOTE':
      return (
        <blockquote
          key={key}
          className="my-5 px-5 py-4 bg-slate-50 border border-slate-200 rounded-md text-slate-700 italic"
        >
          {children}
        </blockquote>
      );
    case 'BR':
      return <br key={key} />;
    case 'A': {
      const rawHref = el.getAttribute('href') || '#';
      const safeHref =
        rawHref.startsWith('https://') ||
        rawHref.startsWith('http://') ||
        rawHref.startsWith('/') ||
        rawHref.startsWith('mailto:')
          ? rawHref
          : '#';
      return (
        <a
          key={key}
          href={safeHref}
          target={safeHref.startsWith('http') ? '_blank' : undefined}
          rel={safeHref.startsWith('http') ? 'noopener noreferrer' : undefined}
          className="text-[#0B2A4A] underline decoration-[#F28C28] underline-offset-4 hover:text-[#F28C28]"
        >
          {children}
        </a>
      );
    }
    default:
      return <React.Fragment key={key}>{children}</React.Fragment>;
  }
}

export const SafeRichText: React.FC<{ html: string; className?: string }> = ({
  html,
  className = '',
}) => {
  const nodes = useMemo(() => {
    if (!html) return null;
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    return Array.from(doc.body.childNodes).map((child, idx) =>
      renderSanitizedNode(child, `rt-${idx}`)
    );
  }, [html]);

  return <div className={`max-w-[72ch] ${className}`}>{nodes}</div>;
};

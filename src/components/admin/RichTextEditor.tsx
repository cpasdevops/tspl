import React, { useRef, useState } from 'react';
import { Bold, Eye, Heading2, Heading3, Italic, List, Type } from 'lucide-react';
import { SafeRichText } from '../common/SafeRichText';

interface RichTextEditorProps {
  label: string;
  value: string;
  onChange: (html: string) => void;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({ label, value, onChange }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [preview, setPreview] = useState(false);

  const wrapSelection = (before: string, after: string, fallbackText: string) => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = value.slice(start, end) || fallbackText;
    const next = value.slice(0, start) + before + selected + after + value.slice(end);
    onChange(next);
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + before.length, start + before.length + selected.length);
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="block text-xs font-semibold text-slate-700">{label}</label>
        <button
          type="button"
          onClick={() => setPreview((p) => !p)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B2A4A] hover:text-[#F28C28] cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{preview ? 'Edit HTML' : 'Preview Formatted'}</span>
        </button>
      </div>

      {!preview && (
        <div className="flex flex-wrap items-center gap-1 p-1.5 bg-slate-100 border border-b-0 border-slate-300 rounded-t-md">
          <button
            type="button"
            title="Heading 2"
            onClick={() => wrapSelection('<h2>', '</h2>\n', 'Section Heading')}
            className="p-1.5 text-slate-700 hover:bg-white rounded cursor-pointer"
          >
            <Heading2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Heading 3"
            onClick={() => wrapSelection('<h3>', '</h3>\n', 'Subheading')}
            className="p-1.5 text-slate-700 hover:bg-white rounded cursor-pointer"
          >
            <Heading3 className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Paragraph"
            onClick={() => wrapSelection('<p>', '</p>\n', 'Paragraph text')}
            className="p-1.5 text-slate-700 hover:bg-white rounded cursor-pointer"
          >
            <Type className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Bold"
            onClick={() => wrapSelection('<strong>', '</strong>', 'important text')}
            className="p-1.5 text-slate-700 hover:bg-white rounded cursor-pointer"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Italic"
            onClick={() => wrapSelection('<em>', '</em>', 'emphasized text')}
            className="p-1.5 text-slate-700 hover:bg-white rounded cursor-pointer"
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Bullet List"
            onClick={() => wrapSelection('<ul>\n  <li>', '</li>\n</ul>\n', 'List item')}
            className="p-1.5 text-slate-700 hover:bg-white rounded cursor-pointer"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      )}

      {preview ? (
        <div className="min-h-[220px] p-4 bg-white border border-slate-300 rounded-md overflow-y-auto">
          <SafeRichText html={value} />
        </div>
      ) : (
        <textarea
          ref={textareaRef}
          rows={10}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2.5 text-xs font-mono border border-slate-300 rounded-b-md focus:outline-none focus:border-[#0B2A4A]"
        />
      )}
    </div>
  );
};

import React, { useRef, useState } from 'react';
import { Upload, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { uploadFileToStorage, type UploadKind } from '../../services/storageService';

interface FileUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string, meta?: { fileName: string; fileSize: string }) => void;
  kind: UploadKind;
  isProtected?: boolean;
  placeholder?: string;
  required?: boolean;
}

export const FileUploadField: React.FC<FileUploadFieldProps> = ({
  label,
  value,
  onChange,
  kind,
  isProtected = false,
  placeholder,
  required = false,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [successName, setSuccessName] = useState<string | null>(null);

  const accept =
    kind === 'image'
      ? 'image/jpeg,image/png,image/webp,image/svg+xml'
      : kind === 'pdf'
      ? 'application/pdf'
      : '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setSuccessName(null);
    setUploading(true);
    setProgress(0);
    try {
      const result = await uploadFileToStorage(file, kind, {
        isProtected,
        onProgress: setProgress,
      });
      onChange(result.url, { fileName: result.fileName, fileSize: result.fileSize });
      setSuccessName(`${result.fileName} (${result.fileSize})`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
        {label} {required && <span className="text-[#F28C28]">*</span>}
      </label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            placeholder ||
            (kind === 'image' ? 'Image URL or upload to Firebase Storage' : 'File URL or upload PDF')
          }
          required={required}
          className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A]"
        />
        <input ref={fileRef} type="file" accept={accept} onChange={handleFile} className="hidden" />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#0B2A4A] bg-slate-100 border border-slate-300 rounded-md hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          {uploading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Uploading {progress}%
            </>
          ) : (
            <>
              <Upload className="w-3.5 h-3.5" />
              Upload {kind === 'image' ? 'Image' : kind === 'pdf' ? 'PDF' : 'File'}
            </>
          )}
        </button>
      </div>
      {successName && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-emerald-700">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          Uploaded: {successName}
        </p>
      )}
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
};

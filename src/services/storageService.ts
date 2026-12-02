import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { storage } from '../lib/firebase';

export type UploadKind = 'image' | 'pdf' | 'resume';

const RULES: Record<UploadKind, { maxBytes: number; mimes: string[]; label: string; folder: string }> = {
  image: {
    maxBytes: 5 * 1024 * 1024,
    mimes: ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'],
    label: 'JPG, PNG, WebP, or SVG image (max 5 MB)',
    folder: 'public/images',
  },
  pdf: {
    maxBytes: 10 * 1024 * 1024,
    mimes: ['application/pdf'],
    label: 'PDF document (max 10 MB)',
    folder: 'public/documents',
  },
  resume: {
    maxBytes: 10 * 1024 * 1024,
    mimes: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ],
    label: 'PDF or Word resume (max 10 MB)',
    folder: 'resumes',
  },
};

export function validateFile(file: File, kind: UploadKind): string | null {
  const rule = RULES[kind];
  if (!rule.mimes.includes(file.type)) {
    return `Invalid file type. Please upload a ${rule.label}.`;
  }
  if (file.size > rule.maxBytes) {
    return `File is too large (${(file.size / (1024 * 1024)).toFixed(1)} MB). Maximum allowed is ${rule.maxBytes / (1024 * 1024)} MB.`;
  }
  return null;
}

export async function uploadFileToStorage(
  file: File,
  kind: UploadKind,
  options?: { isProtected?: boolean; onProgress?: (percent: number) => void }
): Promise<{ url: string; fileName: string; fileSize: string }> {
  const validationError = validateFile(file, kind);
  if (validationError) {
    throw new Error(validationError);
  }

  const rule = RULES[kind];
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const folder = options?.isProtected && kind === 'pdf' ? 'protected/documents' : rule.folder;
  const objectPath = `${folder}/${Date.now()}-${safeName}`;
  const storageRef = ref(storage, objectPath);

  const fileSize =
    file.size >= 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.max(1, Math.round(file.size / 1024))} KB`;

  return new Promise((resolve, reject) => {
    const task = uploadBytesResumable(storageRef, file, { contentType: file.type });

    task.on(
      'state_changed',
      (snapshot) => {
        if (options?.onProgress && snapshot.totalBytes > 0) {
          options.onProgress(Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100));
        }
      },
      (error) => {
        const message =
          error?.code === 'storage/unauthorized'
            ? 'Upload blocked by Firebase Storage rules. Deploy storage.rules in your Firebase project or paste an existing file URL.'
            : error?.message || 'Upload failed. Please verify Firebase Storage is enabled for this project.';
        reject(new Error(message));
      },
      async () => {
        try {
          const url = await getDownloadURL(task.snapshot.ref);
          resolve({ url, fileName: file.name, fileSize });
        } catch (err) {
          reject(err instanceof Error ? err : new Error('Could not retrieve uploaded file URL.'));
        }
      }
    );
  });
}

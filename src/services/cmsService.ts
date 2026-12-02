import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  SEED_AWARDS,
  SEED_CLIENTS,
  SEED_DOWNLOADS,
  SEED_ENQUIRIES,
  SEED_HERO_SLIDES,
  SEED_JOBS,
  SEED_MILESTONES,
  SEED_NETWORK,
  SEED_NEWS,
  SEED_PAGES,
  SEED_PRODUCT_CATEGORIES,
  SEED_PRODUCTS,
  SEED_SITE_SETTINGS,
  SEED_TEAM,
} from '../data/seedData';
import type {
  AwardItem,
  ClientItem,
  CmsPage,
  DownloadItem,
  Enquiry,
  HeroSlide,
  JobApplication,
  JobOpening,
  Milestone,
  NetworkLocation,
  NewsArticle,
  Product,
  ProductCategory,
  SiteSettings,
  TeamMember,
  UserProfile,
  UserRole,
} from '../types/cms';

export function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80) || 'item'
  );
}

export function generateSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  const ts = Date.now().toString(36);
  return `${prefix}-${ts}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
}

function trimStr(val: string | undefined, max: number): string {
  return (val ?? '').trim().slice(0, max);
}

function stripUndefined<T extends Record<string, unknown>>(obj: T): T {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) {
      out[k] = v;
    }
  }
  return out as T;
}

// Generic public reader with automatic seed fallback when Firestore is empty
async function fetchCollectionWithFallback<T extends { id: string }>(
  colName: string,
  fallback: T[],
  publishedOnly = true
): Promise<T[]> {
  try {
    const colRef = collection(db, colName);
    const q = publishedOnly ? query(colRef, where('published', '==', true)) : colRef;
    const snap = await getDocs(q);
    if (snap.empty) {
      return publishedOnly ? fallback : [];
    }
    return snap.docs.map((d) => ({ ...(d.data() as Omit<T, 'id'>), id: d.id } as T));
  } catch (error) {
    console.warn(`Falling back to seed data for ${colName}:`, error);
    return publishedOnly ? fallback : [];
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const snap = await getDoc(doc(db, 'siteSettings', 'main'));
    if (snap.exists()) {
      const data = snap.data() as SiteSettings;
      return {
        ...SEED_SITE_SETTINGS,
        ...data,
        logoUrl: data.logoUrl || SEED_SITE_SETTINGS.logoUrl,
      };
    }
    return SEED_SITE_SETTINGS;
  } catch (error) {
    console.warn('Using fallback siteSettings:', error);
    return SEED_SITE_SETTINGS;
  }
}

export async function saveSiteSettings(settings: SiteSettings): Promise<void> {
  const payload: SiteSettings = stripUndefined({
    companyName: trimStr(settings.companyName, 120) || 'TSPL',
    legalName: trimStr(settings.legalName, 160) || 'TechnoSteel Precision Ltd.',
    tagline: trimStr(settings.tagline, 240),
    logoUrl: trimStr(settings.logoUrl, 1000),
    phone: trimStr(settings.phone, 60) || '+91 20 6742 8800',
    salesEmail: trimStr(settings.salesEmail, 140) || 'sales@tspl-manufacturing.com',
    supportEmail: trimStr(settings.supportEmail, 140),
    hqAddress: trimStr(settings.hqAddress, 400) || 'Pune, India',
    plantAddress: trimStr(settings.plantAddress, 400),
    mapLat: Number(settings.mapLat) || 18.7606,
    mapLng: Number(settings.mapLng) || 73.8636,
    workingHours: trimStr(settings.workingHours, 120),
    linkedinUrl: trimStr(settings.linkedinUrl, 300),
    youtubeUrl: trimStr(settings.youtubeUrl, 300),
    xUrl: trimStr(settings.xUrl, 300),
    stats: (settings.stats || []).slice(0, 8),
    updatedAt: new Date().toISOString(),
  });
  try {
    await setDoc(doc(db, 'siteSettings', 'main'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteSettings/main');
  }
}

// Public fetchers
export const getHeroSlides = async (publishedOnly = true) => {
  const items = await fetchCollectionWithFallback<HeroSlide>('heroSlides', SEED_HERO_SLIDES, publishedOnly);
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
};

export const getCmsPages = async (publishedOnly = true) =>
  fetchCollectionWithFallback<CmsPage>('pages', SEED_PAGES, publishedOnly);

export const getProductCategories = async (publishedOnly = true) => {
  const items = await fetchCollectionWithFallback<ProductCategory>(
    'productCategories',
    SEED_PRODUCT_CATEGORIES,
    publishedOnly
  );
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
};

export const getProducts = async (publishedOnly = true) =>
  fetchCollectionWithFallback<Product>('products', SEED_PRODUCTS, publishedOnly);

export const getMilestones = async (publishedOnly = true) => {
  const items = await fetchCollectionWithFallback<Milestone>('milestones', SEED_MILESTONES, publishedOnly);
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
};

export const getTeamMembers = async (publishedOnly = true) => {
  const items = await fetchCollectionWithFallback<TeamMember>('teamMembers', SEED_TEAM, publishedOnly);
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
};

export const getClients = async (publishedOnly = true) => {
  const items = await fetchCollectionWithFallback<ClientItem>('clients', SEED_CLIENTS, publishedOnly);
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
};

export const getNetworkLocations = async (publishedOnly = true) =>
  fetchCollectionWithFallback<NetworkLocation>('networkLocations', SEED_NETWORK, publishedOnly);

export const getNewsArticles = async (publishedOnly = true) => {
  const items = await fetchCollectionWithFallback<NewsArticle>('news', SEED_NEWS, publishedOnly);
  return [...items].sort((a, b) => (b.publishedDate || '').localeCompare(a.publishedDate || ''));
};

export const getAwards = async (publishedOnly = true) => {
  const items = await fetchCollectionWithFallback<AwardItem>('awards', SEED_AWARDS, publishedOnly);
  return [...items].sort((a, b) => (b.year || '').localeCompare(a.year || ''));
};

export const getDownloads = async (isSignedIn: boolean, includeAllForStaff = false): Promise<DownloadItem[]> => {
  try {
    const colRef = collection(db, 'downloads');
    let q;
    if (includeAllForStaff) {
      q = colRef;
    } else if (isSignedIn) {
      q = query(colRef, where('published', '==', true));
    } else {
      q = query(colRef, where('published', '==', true), where('requiresAuth', '==', false));
    }
    const snap = await getDocs(q);
    if (snap.empty) {
      return includeAllForStaff ? [] : SEED_DOWNLOADS;
    }
    return snap.docs.map((d) => ({ ...(d.data() as Omit<DownloadItem, 'id'>), id: d.id }));
  } catch (error) {
    console.warn('Falling back to seed downloads:', error);
    return SEED_DOWNLOADS;
  }
};

export const getJobs = async (publishedOnly = true) =>
  fetchCollectionWithFallback<JobOpening>('jobs', SEED_JOBS, publishedOnly);

// Generic Staff CRUD write/delete with payload validation matching firebase-blueprint.json
export async function saveDocument<T extends { id?: string }>(
  colName: string,
  idPrefix: string,
  data: T
): Promise<string> {
  const { id, ...rest } = data as Record<string, unknown>;
  const docId = typeof id === 'string' && id.trim().length > 0 ? id.trim() : generateSafeId(idPrefix);
  const cleanPayload = stripUndefined(rest);
  try {
    await setDoc(doc(db, colName, docId), cleanPayload);
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${colName}/${docId}`);
  }
}

export async function deleteDocument(colName: string, id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, colName, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${colName}/${id}`);
  }
}

// Enquiries (Public create, owner read own, staff read/update all)
export async function submitEnquiry(
  input: Omit<Enquiry, 'id' | 'status' | 'notes' | 'createdAt' | 'monthKey'>
): Promise<string> {
  const id = generateSafeId('enq');
  const now = new Date();
  const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const payload = stripUndefined({
    userId: trimStr(input.userId, 128),
    fullName: trimStr(input.fullName, 120),
    company: trimStr(input.company, 140),
    email: trimStr(input.email, 160),
    phone: trimStr(input.phone, 40),
    subject: trimStr(input.subject, 180),
    productId: trimStr(input.productId, 128),
    productTitle: trimStr(input.productTitle, 140),
    message: trimStr(input.message, 4000),
    status: 'new',
    notes: '',
    createdAt: now.toISOString(),
    monthKey,
  });
  try {
    await setDoc(doc(db, 'enquiries', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `enquiries/${id}`);
  }
}

export async function getAllEnquiriesForStaff(): Promise<Enquiry[]> {
  try {
    const snap = await getDocs(collection(db, 'enquiries'));
    return snap.docs
      .map((d) => ({ ...(d.data() as Omit<Enquiry, 'id'>), id: d.id }))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'enquiries');
  }
}

export async function getUserEnquiries(uid: string): Promise<Enquiry[]> {
  try {
    const q = query(collection(db, 'enquiries'), where('userId', '==', uid));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ ...(d.data() as Omit<Enquiry, 'id'>), id: d.id }))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'enquiries');
  }
}

export async function updateEnquiryStatus(
  id: string,
  status: Enquiry['status'],
  notes: string
): Promise<void> {
  try {
    await updateDoc(doc(db, 'enquiries', id), {
      status,
      notes: trimStr(notes, 3000),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `enquiries/${id}`);
  }
}

// Job Applications
export async function submitJobApplication(
  input: Omit<JobApplication, 'id' | 'status' | 'notes' | 'createdAt'>
): Promise<string> {
  const id = generateSafeId('app');
  const payload = stripUndefined({
    jobId: trimStr(input.jobId, 128),
    jobTitle: trimStr(input.jobTitle, 140),
    userId: trimStr(input.userId, 128),
    fullName: trimStr(input.fullName, 120),
    email: trimStr(input.email, 160),
    phone: trimStr(input.phone, 40),
    experienceYears: trimStr(input.experienceYears, 40),
    coverLetter: trimStr(input.coverLetter, 3000),
    resumeUrl: trimStr(input.resumeUrl, 1000),
    resumeFileName: trimStr(input.resumeFileName, 160),
    status: 'received',
    notes: '',
    createdAt: new Date().toISOString(),
  });
  try {
    await setDoc(doc(db, 'jobApplications', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `jobApplications/${id}`);
  }
}

export async function getAllJobApplicationsForStaff(): Promise<JobApplication[]> {
  try {
    const snap = await getDocs(collection(db, 'jobApplications'));
    return snap.docs
      .map((d) => ({ ...(d.data() as Omit<JobApplication, 'id'>), id: d.id }))
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'jobApplications');
  }
}

export async function updateJobApplicationStatus(
  id: string,
  status: JobApplication['status'],
  notes: string
): Promise<void> {
  try {
    await updateDoc(doc(db, 'jobApplications', id), {
      status,
      notes: trimStr(notes, 2000),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `jobApplications/${id}`);
  }
}

// Users (Admin only list + role change)
export async function getAllUsersForAdmin(): Promise<UserProfile[]> {
  try {
    const snap = await getDocs(collection(db, 'users'));
    return snap.docs.map((d) => ({ ...(d.data() as UserProfile), uid: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'users');
  }
}

export async function updateUserRole(uid: string, role: UserRole): Promise<void> {
  try {
    await updateDoc(doc(db, 'users', uid), {
      role,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
  }
}

// One-click Admin Demo Data Seeder
export async function seedAllCollectionsToFirestore(overwrite = false): Promise<{ seededCount: number }> {
  let seededCount = 0;

  const commitBatch = async <T extends { id: string }>(colName: string, items: T[]) => {
    const existingSnap = await getDocs(collection(db, colName));
    if (!overwrite && !existingSnap.empty) return;
    const batch = writeBatch(db);
    for (const item of items) {
      const { id, ...rest } = item as Record<string, unknown>;
      batch.set(doc(db, colName, String(id)), stripUndefined(rest));
      seededCount += 1;
    }
    await batch.commit();
  };

  try {
    const settingsSnap = await getDoc(doc(db, 'siteSettings', 'main'));
    if (overwrite || !settingsSnap.exists()) {
      await setDoc(doc(db, 'siteSettings', 'main'), stripUndefined(SEED_SITE_SETTINGS as unknown as Record<string, unknown>));
      seededCount += 1;
    }

    await commitBatch('heroSlides', SEED_HERO_SLIDES);
    await commitBatch('pages', SEED_PAGES);
    await commitBatch('productCategories', SEED_PRODUCT_CATEGORIES);
    await commitBatch('products', SEED_PRODUCTS);
    await commitBatch('milestones', SEED_MILESTONES);
    await commitBatch('teamMembers', SEED_TEAM);
    await commitBatch('clients', SEED_CLIENTS);
    await commitBatch('networkLocations', SEED_NETWORK);
    await commitBatch('news', SEED_NEWS);
    await commitBatch('awards', SEED_AWARDS);
    await commitBatch('downloads', SEED_DOWNLOADS);
    await commitBatch('jobs', SEED_JOBS);

    // Seed sample enquiries only if empty so admins see realistic dashboard analytics immediately
    const enqSnap = await getDocs(collection(db, 'enquiries'));
    if (enqSnap.empty) {
      for (const enq of SEED_ENQUIRIES) {
        const { id, ...rest } = enq;
        // Enquiries create rule requires status 'new' and notes '' on create; then update if needed
        await setDoc(doc(db, 'enquiries', id), {
          ...stripUndefined(rest as unknown as Record<string, unknown>),
          userId: '',
          status: 'new',
          notes: '',
        });
        if (enq.status !== 'new' || enq.notes) {
          await updateDoc(doc(db, 'enquiries', id), {
            status: enq.status,
            notes: enq.notes || '',
          });
        }
        seededCount += 1;
      }
    }

    return { seededCount };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'seedAllCollections');
  }
}

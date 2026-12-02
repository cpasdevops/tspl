export type UserRole = 'admin' | 'editor' | 'user';

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  eyebrow?: string;
  ctaLabel: string;
  ctaLink: string;
  imageUrl: string;
  order: number;
  published: boolean;
  updatedAt?: string;
}

export interface PageHighlight {
  label: string;
  value: string;
  detail?: string;
}

export interface CmsPage {
  id: string;
  slug: string;
  section: string;
  title: string;
  subtitle?: string;
  heroImageUrl?: string;
  bodyHtml: string;
  highlights?: PageHighlight[];
  seoTitle?: string;
  seoDescription?: string;
  published: boolean;
  updatedAt?: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  parentId?: string;
  description?: string;
  imageUrl?: string;
  order: number;
  published: boolean;
}

export interface ProductSpec {
  parameter: string;
  value: string;
  standard?: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  sku?: string;
  summary: string;
  description: string;
  gallery: string[];
  specs: ProductSpec[];
  applications?: string[];
  brochureUrl?: string;
  featured: boolean;
  published: boolean;
  seoTitle?: string;
  seoDescription?: string;
  updatedAt?: string;
}

export interface Milestone {
  id: string;
  year: string;
  title: string;
  description: string;
  metric?: string;
  order: number;
  published: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  experience?: string;
  photoUrl?: string;
  linkedinUrl?: string;
  order: number;
  published: boolean;
}

export interface ClientItem {
  id: string;
  name: string;
  sector: string;
  logoUrl?: string;
  website?: string;
  order: number;
  published: boolean;
}

export type NetworkLocationType =
  | 'Manufacturing Plant'
  | 'Regional Office'
  | 'Export Hub'
  | 'Service Center';

export interface NetworkLocation {
  id: string;
  name: string;
  type: NetworkLocationType;
  region: string;
  city: string;
  country: string;
  address: string;
  phone?: string;
  email?: string;
  published: boolean;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  content: string;
  imageUrl?: string;
  publishedDate: string;
  published: boolean;
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category?: string;
  description: string;
  imageUrl?: string;
  published: boolean;
}

export interface DownloadItem {
  id: string;
  title: string;
  category: string;
  description?: string;
  fileUrl: string;
  fileSize: string;
  fileType: string;
  requiresAuth: boolean;
  published: boolean;
}

export type EmploymentType = 'Full-time' | 'Contract' | 'Internship';

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: EmploymentType;
  experience: string;
  summary: string;
  requirements?: string[];
  published: boolean;
  postedDate?: string;
}

export type ApplicationStatus = 'received' | 'shortlisted' | 'interview' | 'rejected' | 'hired';

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  userId?: string;
  fullName: string;
  email: string;
  phone: string;
  experienceYears?: string;
  coverLetter?: string;
  resumeUrl: string;
  resumeFileName?: string;
  status: ApplicationStatus;
  notes?: string;
  createdAt?: string;
}

export type EnquiryStatus = 'new' | 'in_review' | 'quoted' | 'closed';

export interface Enquiry {
  id: string;
  userId?: string;
  fullName: string;
  company?: string;
  email: string;
  phone: string;
  subject: string;
  productId?: string;
  productTitle?: string;
  message: string;
  status: EnquiryStatus;
  notes?: string;
  createdAt?: string;
  monthKey: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  company?: string;
  phone?: string;
  role: UserRole;
  createdAt?: string;
  updatedAt?: string;
}

export interface StatCounter {
  label: string;
  value: number;
  suffix: string;
  context: string;
}

export interface SiteSettings {
  companyName: string;
  legalName: string;
  tagline?: string;
  logoUrl?: string;
  phone: string;
  salesEmail: string;
  supportEmail?: string;
  hqAddress: string;
  plantAddress?: string;
  mapLat: number;
  mapLng: number;
  workingHours?: string;
  linkedinUrl?: string;
  youtubeUrl?: string;
  xUrl?: string;
  stats?: StatCounter[];
  updatedAt?: string;
}

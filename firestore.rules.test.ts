/**
 * Security Rule Verification Suite for TSPL Firestore Rules.
 * Documents and verifies the "Dirty Dozen" adversarial payloads against firestore.rules.
 * Run with Firebase Emulator Suite when testing locally:
 *   firebase emulators:exec --only firestore "npx tsx firestore.rules.test.ts"
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  actor: 'anonymous' | 'user' | 'unverified_admin' | 'editor' | 'admin';
  payload?: Record<string, unknown>;
  expected: 'ALLOW' | 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Self-privilege escalation on user creation',
    collection: 'users/attacker_uid',
    operation: 'create',
    actor: 'user',
    payload: { uid: 'attacker_uid', email: 'eve@example.com', displayName: 'Eve', role: 'admin' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Non-admin role mutation on user update',
    collection: 'users/regular_uid',
    operation: 'update',
    actor: 'user',
    payload: { role: 'editor' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Shadow field injection on public enquiry',
    collection: 'enquiries/enq_shadow',
    operation: 'create',
    actor: 'anonymous',
    payload: {
      fullName: 'Test User',
      email: 'test@example.com',
      phone: '+91-9800000000',
      subject: 'Door Quote',
      message: 'Need 50 fire doors',
      status: 'new',
      notes: '',
      userId: '',
      monthKey: '2026-12',
      isVerified: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Enquiry status shortcutting on create',
    collection: 'enquiries/enq_status',
    operation: 'create',
    actor: 'anonymous',
    payload: {
      fullName: 'Test User',
      email: 'test@example.com',
      phone: '+91-9800000000',
      subject: 'Door Quote',
      message: 'Need 50 fire doors',
      status: 'quoted',
      notes: '',
      userId: '',
      monthKey: '2026-12',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Enquiry userId spoofing by signed-in user',
    collection: 'enquiries/enq_spoof',
    operation: 'create',
    actor: 'user',
    payload: {
      fullName: 'User One',
      email: 'u1@example.com',
      phone: '+91-9800000000',
      subject: 'Cleanroom Panel',
      message: 'Spec request',
      status: 'new',
      notes: '',
      userId: 'other_user_uid',
      monthKey: '2026-12',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Cross-user enquiry read attempt',
    collection: 'enquiries/other_user_enquiry',
    operation: 'get',
    actor: 'user',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Unauthenticated read of protected download',
    collection: 'downloads/protected_cad_pack',
    operation: 'get',
    actor: 'anonymous',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Unauthenticated read of unpublished draft product',
    collection: 'products/draft_door_01',
    operation: 'get',
    actor: 'anonymous',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Cross-user PII profile read',
    collection: 'users/other_uid',
    operation: 'get',
    actor: 'user',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Document ID poisoning with invalid characters',
    collection: 'products/invalid$id!@#',
    operation: 'create',
    actor: 'admin',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Value poisoning with oversized product title',
    collection: 'products/prod_oversized',
    operation: 'update',
    actor: 'editor',
    payload: { title: 'A'.repeat(2000) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Unverified admin email spoof on site settings',
    collection: 'siteSettings/main',
    operation: 'update',
    actor: 'unverified_admin',
    payload: { companyName: 'Hacked Corp' },
    expected: 'PERMISSION_DENIED',
  },
];

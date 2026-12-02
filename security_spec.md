# TSPL Firestore Security Specification (Phase 0 TDD)

## 1. Core Data Invariants
1. **Default Deny**: All unspecified paths under `/databases/{database}/documents` reject reads and writes.
2. **Published Content Visibility**: Unauthenticated visitors may only read published CMS documents (`published == true`) and public downloads (`requiresAuth == false && published == true`). Draft/unpublished documents are readable only by verified `admin` or `editor` staff.
3. **Protected Downloads Isolation**: Downloads with `requiresAuth == true` require an authenticated user (`request.auth != null`) to read.
4. **Role-Based Write Gate**: Only verified `admin` or `editor` users can create, update, or delete CMS collections (`heroSlides`, `pages`, `productCategories`, `products`, `milestones`, `teamMembers`, `clients`, `networkLocations`, `news`, `awards`, `downloads`, `jobs`, `siteSettings`).
5. **Enquiry & Application Privacy**: Anyone may create a valid enquiry (`status == 'new'`, `notes == ''`) or job application (`status == 'received'`, `notes == ''`). Reading or listing enquiries is restricted strictly to `admin`/`editor` staff or the authenticated owner (`resource.data.userId == request.auth.uid`).
6. **Privilege Escalation Prevention**: Users cannot assign themselves `admin` or `editor` roles during registration or update their own `role` field. Only an existing `admin` (or bootstrapped admin `vidyasharma121@gmail.com` with `email_verified == true`) can manage user roles.
7. **Schema & Boundary Integrity**: Every string, array, and document ID is strictly validated for type, allowed keys (`hasAll`/`hasOnly`), and max length to prevent shadow fields and payload exhaustion.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Self-Privilege Escalation on Create (`users/{uid}`)**: `{ "uid": "u1", "email": "eve@test.com", "displayName": "Eve", "role": "admin" }` -> MUST BE DENIED.
2. **Role Mutation on Update (`users/{uid}`)**: Non-admin updating `role` from `"user"` to `"editor"` -> MUST BE DENIED.
3. **Shadow Field Injection (`enquiries/{id}`)**: Valid enquiry payload plus `"isVerified": true` -> MUST BE DENIED by `hasOnly`.
4. **Enquiry Status Shortcutting (`enquiries/{id}`)**: Public create with `"status": "quoted"` instead of `"new"` -> MUST BE DENIED.
5. **Enquiry Identity Spoofing (`enquiries/{id}`)**: Signed-in user `u1` creating an enquiry with `"userId": "u2"` -> MUST BE DENIED.
6. **Unauthorized Enquiry Read (`enquiries/{id}`)**: Regular user `u1` reading enquiry belonging to `u2` -> MUST BE DENIED.
7. **Protected Download Bypass (`downloads/{id}`)**: Unauthenticated visitor reading a document where `requiresAuth == true` -> MUST BE DENIED.
8. **Unpublished Draft Leak (`products/{id}`)**: Unauthenticated visitor reading a product where `published == false` -> MUST BE DENIED.
9. **PII Cross-User Read (`users/{otherUid}`)**: Regular user `u1` reading `users/u2` -> MUST BE DENIED.
10. **ID Poisoning (`products/{hugeId}`)**: Document ID > 128 chars or containing invalid symbols -> MUST BE DENIED by `isValidId()`.
11. **Value Poisoning (`products/{id}`)**: Editor writing a 50KB title or numeric `title` -> MUST BE DENIED by `isValidProduct()`.
12. **Unverified Admin Email Spoof (`siteSettings/main`)**: Token with `email == 'vidyasharma121@gmail.com'` and `email_verified == false` -> MUST BE DENIED.

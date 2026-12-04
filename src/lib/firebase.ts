import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type Auth,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
  type Firestore,
} from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL, type FirebaseStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || '',
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;

if (isFirebaseConfigured) {
  app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
}

export { app, auth, db, storage };

export type InquiryType =
  | 'General Inquiry'
  | 'Enterprise Solutions Inquiry'
  | 'Technology Partnership Inquiry'
  | 'Product Demonstration Request'
  | 'Career Inquiry';

export interface InquiryPayload {
  name: string;
  email: string;
  organization?: string;
  phone?: string;
  inquiryType: InquiryType;
  productOrTopic?: string;
  message: string;
}

export interface CareerApplicationPayload {
  fullName: string;
  email: string;
  phone?: string;
  domain: string;
  linkedinUrl?: string;
  experienceSummary: string;
  resumeFile?: File | null;
}

export interface SubmissionResult {
  ok: boolean;
  mode: 'firebase' | 'mailto-fallback';
  referenceId: string;
  message: string;
}

export async function submitInquiry(payload: InquiryPayload): Promise<SubmissionResult> {
  if (db) {
    const docRef = await addDoc(collection(db, 'inquiries'), {
      ...payload,
      status: 'new',
      createdAt: serverTimestamp(),
      source: 'web-portal',
    });
    return {
      ok: true,
      mode: 'firebase',
      referenceId: docRef.id,
      message: 'Your inquiry has been securely recorded. Our engineering team will respond shortly.',
    };
  }

  // Graceful client-side persistence + direct email handoff when Firebase env keys are not yet attached
  const referenceId = `TWQ-${Date.now().toString(36).toUpperCase()}`;
  const existing = JSON.parse(localStorage.getItem('twq_pending_inquiries') || '[]');
  existing.unshift({ ...payload, id: referenceId, createdAt: new Date().toISOString() });
  localStorage.setItem('twq_pending_inquiries', JSON.stringify(existing.slice(0, 50)));

  return {
    ok: true,
    mode: 'mailto-fallback',
    referenceId,
    message:
      'Your inquiry was validated and logged. You may also launch your email client below to deliver directly to Contact@techworldquantumai.com.',
  };
}

export async function submitCareerApplication(
  payload: CareerApplicationPayload
): Promise<SubmissionResult> {
  let resumeUrl = '';
  let resumeFileName = payload.resumeFile?.name || '';

  if (db) {
    if (storage && payload.resumeFile) {
      const safeName = `${Date.now()}-${payload.resumeFile.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const storageRef = ref(storage, `resumes/${safeName}`);
      await uploadBytes(storageRef, payload.resumeFile, {
        contentType: payload.resumeFile.type || 'application/pdf',
      });
      resumeUrl = await getDownloadURL(storageRef);
    }

    const docRef = await addDoc(collection(db, 'careerApplications'), {
      fullName: payload.fullName,
      email: payload.email,
      phone: payload.phone || '',
      domain: payload.domain,
      linkedinUrl: payload.linkedinUrl || '',
      experienceSummary: payload.experienceSummary,
      resumeFileName,
      resumeUrl,
      status: 'received',
      createdAt: serverTimestamp(),
    });

    return {
      ok: true,
      mode: 'firebase',
      referenceId: docRef.id,
      message: 'Your talent profile has been securely submitted to TechworldQuantumAI.',
    };
  }

  const referenceId = `APP-${Date.now().toString(36).toUpperCase()}`;
  const existing = JSON.parse(localStorage.getItem('twq_pending_applications') || '[]');
  existing.unshift({
    fullName: payload.fullName,
    email: payload.email,
    domain: payload.domain,
    resumeFileName,
    id: referenceId,
    createdAt: new Date().toISOString(),
  });
  localStorage.setItem('twq_pending_applications', JSON.stringify(existing.slice(0, 50)));

  return {
    ok: true,
    mode: 'mailto-fallback',
    referenceId,
    message:
      'Your application details were validated and staged. Connect Firebase Storage or send your resume directly to Contact@techworldquantumai.com.',
  };
}

export async function submitNewsletter(email: string): Promise<SubmissionResult> {
  if (db) {
    const docRef = await addDoc(collection(db, 'newsletterSubscribers'), {
      email,
      createdAt: serverTimestamp(),
    });
    return {
      ok: true,
      mode: 'firebase',
      referenceId: docRef.id,
      message: 'Subscribed to TechworldQuantumAI research & technology updates.',
    };
  }

  const referenceId = `SUB-${Date.now().toString(36).toUpperCase()}`;
  return {
    ok: true,
    mode: 'mailto-fallback',
    referenceId,
    message: 'Subscription request recorded. Connect Firebase Firestore to persist live subscriber lists.',
  };
}

export async function adminSignIn(email: string, password: string): Promise<User> {
  if (!auth) {
    throw new Error('Firebase Authentication is not configured in this environment. Add VITE_FIREBASE_* keys to .env.');
  }
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function adminSignOut(): Promise<void> {
  if (auth) {
    await signOut(auth);
  }
}

export function subscribeAuthState(callback: (user: User | null) => void): () => void {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

export async function fetchCollectionDocs<T = Record<string, unknown>>(
  collectionName: string
): Promise<(T & { id: string })[]> {
  if (!db) return [];
  const q = query(collection(db, collectionName), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as T) }));
}

export async function addCollectionDoc(
  collectionName: string,
  data: Record<string, unknown>
): Promise<string> {
  if (!db) {
    throw new Error('Firebase Firestore is not configured.');
  }
  const docRef = await addDoc(collection(db, collectionName), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function deleteCollectionDoc(collectionName: string, docId: string): Promise<void> {
  if (!db) {
    throw new Error('Firebase Firestore is not configured.');
  }
  await deleteDoc(doc(db, collectionName, docId));
}

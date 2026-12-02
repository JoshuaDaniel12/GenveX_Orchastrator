import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  User,
} from 'firebase/auth';
import { ref, get, set } from 'firebase/database';
import { getFirebaseAuth, getFirebaseDatabase } from './config';
import { UserProfile, UserRole } from '@/types/user';

export async function signIn(
  email: string,
  password: string,
  rememberMe: boolean = true
): Promise<User> {
  const auth = getFirebaseAuth();
  
  // Set session persistence based on "remember me"
  await setPersistence(
    auth,
    rememberMe ? browserLocalPersistence : browserSessionPersistence
  );
  
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

export async function signUp(
  email: string,
  password: string,
  displayName: string
): Promise<User> {
  const auth = getFirebaseAuth();
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  
  // Create default user profile in RTDB
  const db = getFirebaseDatabase();
  const userRef = ref(db, `users/${credential.user.uid}`);
  
  const now = Date.now();
  const defaultProfile: Omit<UserProfile, 'uid'> = {
    email,
    displayName,
    role: 'manager',
    companyId: 'default_company',
    industry: null,
    permissions: [],
    createdAt: now,
    lastLogin: now,
  };
  
  await set(userRef, defaultProfile);
  return credential.user;
}

export async function signOut(): Promise<void> {
  const auth = getFirebaseAuth();
  await firebaseSignOut(auth);
}

export async function resetPassword(email: string): Promise<void> {
  const auth = getFirebaseAuth();
  await sendPasswordResetEmail(auth, email);
}

export function onAuthChange(callback: (user: User | null) => void): () => void {
  const auth = getFirebaseAuth();
  return onAuthStateChanged(auth, callback);
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const db = getFirebaseDatabase();
  const userRef = ref(db, `users/${uid}`);
  const snapshot = await get(userRef);
  
  if (snapshot.exists()) {
    return { uid, ...snapshot.val() } as UserProfile;
  }
  
  return null;
}

export async function getUserRole(uid: string): Promise<UserRole | null> {
  const profile = await getUserProfile(uid);
  return profile?.role ?? null;
}

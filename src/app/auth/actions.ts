'use client';

import { initializeFirebase } from '@/firebase';
import {
  GoogleAuthProvider,
  signInWithRedirect,
  signOut as firebaseSignOut,
} from 'firebase/auth';

// This function is being deprecated in favor of a direct implementation in the Header component.
// It is kept here to avoid breaking other potential dependencies but should not be used for new sign-ins.
export async function signInWithGoogle() {
  const { auth } = initializeFirebase();
  const provider = new GoogleAuthProvider();
  try {
    await signInWithRedirect(auth, provider);
  } catch (error) {
    console.error('Error during Google sign-in redirect:', error);
  }
}

export async function signOut() {
  const { auth } = initializeFirebase();
  try {
    await firebaseSignOut(auth);
  } catch (error) {
    console.error('Error during sign-out:', error);
  }
}

'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User, type Auth } from 'firebase/auth';
import { useAuth } from '@/firebase';

export interface UserAuthHookResult {
  user: User | null;
  isUserLoading: boolean;
  userError: Error | null;
}

/**
 * Custom hook to get the current authenticated user from Firebase.
 * Handles loading and error states.
 * @returns An object containing the user, loading status, and error.
 */
export function useUser(): UserAuthHookResult {
  const auth = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [isUserLoading, setIsUserLoading] = useState(true);
  const [userError, setUserError] = useState<Error | null>(null);

  useEffect(() => {
    if (!auth) {
      setIsUserLoading(false);
      setUserError(new Error("Firebase Auth instance is not available."));
      return;
    }

    const unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser) => {
        setUser(firebaseUser);
        setIsUserLoading(false);
      },
      (error) => {
        console.error("Auth state change error:", error);
        setUserError(error);
        setIsUserLoading(false);
      }
    );

    return () => unsubscribe(); // Cleanup subscription on unmount
  }, [auth]);

  return { user, isUserLoading, userError };
}

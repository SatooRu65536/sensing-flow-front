import { useActionState, useEffect } from 'react';
import {
  getCurrentUser,
  fetchAuthSession,
  signInWithRedirect,
  signOut,
  type AuthSession,
  type AuthUser,
} from 'aws-amplify/auth';

export function useAuth() {
  const [{ user, session }, auth, isPending] = useActionState<{ user?: AuthUser; session?: AuthSession }>(async () => {
    try {
      const user = await getCurrentUser();
      const session = await fetchAuthSession();
      return { user, session };
    } catch {
      return {};
    }
  }, {});

  useEffect(() => {
    const init = async () => {};
    init();
  }, []);

  const login = () => signInWithRedirect();
  const logout = () => signOut();

  return { user, session, isSignedIn, login, logout };
}

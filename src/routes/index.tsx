import { createFileRoute } from '@tanstack/react-router';
import { Amplify } from 'aws-amplify';
import { signInWithRedirect, getCurrentUser, fetchAuthSession, signOut } from 'aws-amplify/auth';
import { useEffect, useState } from 'react';

export const Route = createFileRoute('/')({
  component: App,
});

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: import.meta.env.VITE_AWS_USER_POOL_ID,
      userPoolClientId: import.meta.env.VITE_AWS_USER_POOL_CLIENT_ID,
      loginWith: {
        oauth: {
          domain: import.meta.env.VITE_AWS_LOGIN_DOMAIN,
          scopes: ['openid'],
          redirectSignIn: [import.meta.env.VITE_REDIRECT_URI],
          redirectSignOut: [import.meta.env.VITE_REDIRECT_URI],
          responseType: 'code',
        },
      },
      signUpVerificationMethod: 'code',
      userAttributes: {
        email: { required: true },
      },
      passwordFormat: {
        minLength: 8,
        requireUppercase: true,
        requireLowercase: true,
      },
    },
  },
});

function App() {
  const [user, setUser] = useState<string>('');
  const [session, setSession] = useState<string>('');
  const [isSignedIn, setIsSignedIn] = useState<boolean>(false);

  useEffect(() => {
    const init = async () => {
      try {
        const user = await getCurrentUser();
        const session = await fetchAuthSession();
        setUser(JSON.stringify(user, null, 2));
        setSession(JSON.stringify(session, null, 2));
        setIsSignedIn(true);
      } catch {
        setIsSignedIn(false);
      }
    };
    init();
  }, [setUser, setSession, setIsSignedIn]);

  return (
    <div>
      <div>
        <h1>Cognito User Pools sample with external IdP</h1>
      </div>
      <div>
        <button onClick={() => signInWithRedirect()} disabled={isSignedIn}>
          Open Managed Login
        </button>
        <button onClick={() => signOut()} disabled={!isSignedIn}>
          Sign Out
        </button>
      </div>
      <div>
        <label>Signed In?：</label>
        <span>{isSignedIn ? 'TRUE' : 'FALSE'}</span>
      </div>
      <div>
        <pre>{user}</pre>
        <pre>{session}</pre>
      </div>
    </div>
  );
}

'use client';
import { memo, useEffect, useRef } from 'react';
import { useClerk, useUser } from '@clerk/nextjs';
import { markup } from '../lib/markup';
import { setAuth, start } from '../lib/client';

// The page is plain HTML and JavaScript. React mounts it once and then leaves it alone.
const Markup = memo(function Markup() {
  const on = useRef(false);
  useEffect(() => { if (!on.current) { on.current = true; start(); } }, []);
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
});

function Account() {
  const clerk = useClerk(), { isLoaded, isSignedIn } = useUser();
  useEffect(() => {
    if (isLoaded) setAuth({ signedIn: isSignedIn, open: () => clerk.openSignIn(), out: () => clerk.signOut({ redirectUrl: '/' }) });
  }, [clerk, isLoaded, isSignedIn]);
  return null;
}

export default function Sanctuary() {
  return <>{process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? <Account /> : null}<Markup /></>;
}

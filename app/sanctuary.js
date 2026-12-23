'use client';
import { memo, useEffect, useRef } from 'react';
import { markup } from '../lib/markup';
import { start } from '../lib/client';

// The page is plain HTML and JavaScript. React mounts it once and then leaves it alone.
export default memo(function Sanctuary() {
  const on = useRef(false);
  useEffect(() => { if (!on.current) { on.current = true; start(); } }, []);
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
});

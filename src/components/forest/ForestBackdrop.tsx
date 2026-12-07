'use client';

import { usePathname } from 'next/navigation';
import Forest from './Forest';
import BugEngine from '@/components/bugs/BugEngine';

export default function ForestBackdrop() {
  const pathname = usePathname();
  if (pathname.startsWith('/studio') || pathname.startsWith('/preview')) return null;
  const quiet = pathname.startsWith('/blog/');
  return (
    <>
      <link rel="preload" as="image" href="/forest/canopy-v2.webp" type="image/webp" media="(min-width: 761px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/forest/canopy-v2-mobile.webp" type="image/webp" media="(max-width: 760px)" fetchPriority="high" />
      <div className={`site-forest${quiet ? ' reading-forest' : ''}`}><Forest quiet={quiet} /></div>
      {!quiet && pathname !== '/ecosystem' && <div className="site-bugs"><BugEngine ambient /></div>}
    </>
  );
}

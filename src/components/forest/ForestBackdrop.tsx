'use client';

import { usePathname } from 'next/navigation';
import Forest from './Forest';

export default function ForestBackdrop() {
  const pathname = usePathname();
  if (pathname.startsWith('/studio') || pathname.startsWith('/preview')) return null;
  // The homepage's own scene scrolls into the supplied cave, as in the reference.
  if (pathname === '/') return <div className="site-forest reference-understory" aria-hidden="true" />;
  const quiet = pathname.startsWith('/blog/');
  return <div className={`site-forest${quiet ? ' reading-forest' : ''}`}>
    <Forest quiet={quiet} inhabited={pathname !== '/ecosystem'} />
  </div>;
}

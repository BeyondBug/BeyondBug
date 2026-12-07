'use client';
import Link from 'next/link';
export default function ErrorPage({reset}:{reset:()=>void}){return <main id="main" className="page-content"><p className="eyebrow">SIGNAL INTERRUPTED</p><h1>The forest is still here.</h1><p>This page could not load. Please try again in a moment.</p><button className="button primary" onClick={reset}>Try again</button> <Link href="/">Back to the forest</Link></main>}

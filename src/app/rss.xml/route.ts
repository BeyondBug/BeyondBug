import {getPosts} from '@/lib/content';
import {siteUrl} from '@/lib/urls';
import {escapeXml} from '@/lib/safe.mjs';
export const revalidate=300;
export async function GET(){const posts=await getPosts();return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>BeyondBug Field Notes</title><link>${escapeXml(siteUrl())}/blog</link><description>Dispatches from the BeyondBug ecosystem.</description>${posts.map(p=>`<item><title>${escapeXml(p.title)}</title><link>${escapeXml(siteUrl())}/blog/${escapeXml(p.slug)}</link><guid>${escapeXml(siteUrl())}/blog/${escapeXml(p.slug)}</guid><description>${escapeXml(p.excerpt)}</description><pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate></item>`).join('')}</channel></rss>`,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}})}

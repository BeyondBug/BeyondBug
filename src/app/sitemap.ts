import type {MetadataRoute} from 'next';
import {getContent} from '@/lib/content';
import {siteUrl} from '@/lib/urls';
export default async function sitemap():Promise<MetadataRoute.Sitemap>{const d=await getContent();return ['','/about','/team','/projects','/achievements','/events','/blog','/ecosystem','/privacy',...d.members.map(m=>`/team/${m.slug}`),...d.projects.map(p=>`/projects/${p.slug}`),...d.posts.map(p=>`/blog/${p.slug}`),...d.events.map(e=>`/events/${e.slug}`)].map(p=>({url:siteUrl()+p}))}

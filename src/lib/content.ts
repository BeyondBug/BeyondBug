import 'server-only';
import {createClient} from 'next-sanity';
import {unstable_cache} from 'next/cache';
import {members as seedMembers,projects as seedProjects} from './seed';
import {researchedAchievements} from './achievements';
import {imageUrl,sanityReady} from './urls';
import type {Member,Project,Achievement,Post,Event} from './types';
export const publicClient=()=>createClient({projectId:process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,dataset:process.env.NEXT_PUBLIC_SANITY_DATASET||'production',apiVersion:process.env.NEXT_PUBLIC_SANITY_API_VERSION||'2025-02-19',useCdn:false,perspective:'published',token:process.env.SANITY_API_READ_TOKEN});
async function read<T>(query:string,fallback:T):Promise<T>{if(!sanityReady())return fallback;try{return await publicClient().fetch<T>(query,{}, {next:{revalidate:300,tags:['content']}})}catch{console.warn('Published content temporarily unavailable.');return fallback}}
const memberProjection=`{_id,name,alias,bio,interests,skills,github,linkedin,portfolio,contributions,photoApproved,"slug":slug.current,"photo":photo.asset._ref}`;
const authorProjection=`authors[]->${memberProjection}`;
export async function getMembers(){const data=await read<Member[]>(`*[_type=="teamMember"]|order(order asc)${memberProjection}`,seedMembers);return data.map(m=>({...m,github:m.github||(m.slug==='harish-kumar'?'https://github.com/Harishkumar-47':undefined),photo:m.photoApproved?imageUrl(m.photo):undefined}));}
export async function getProjects(){const curated=await read<Project[]>(`*[_type=="project"]{_id,name,description,architecture,category,stack,repository,demo,featured,status,"slug":slug.current,"members":members[]->${memberProjection}}`,[]);const repos=await read<Project[]>(`*[_type=="repositorySnapshot"]{_id,slug,name,description,category,language,repository,fork,parent,stars,forks,license,updatedAt,archived,topics,releases,source}`,seedProjects);const merged:Project[]=repos.map(p=>({...p,...Object.fromEntries(Object.entries(curated.find(c=>c.slug===p.slug)||{}).filter(([,v])=>v!==null&&v!==undefined&&v!=='')),source:p.source||'GitHub sync'}));for(const p of curated)if(!merged.some(x=>x.slug===p.slug))merged.push(p);return merged.filter(p=>p.slug!=='beyondbug'&&p.slug!=='beyondbug-web'||p.featured);}
export async function getAchievements(){return read<Achievement[]>(`*[_type=="achievement" && verificationStatus in ["verified","reported"]]|order(coalesce(date,string(year)+"-01-01") desc){_id,title,date,endDate,year,evidenceLabel,externalTeam,sourceUrls,category,result,description,organizer,evidence,verificationStatus,classification,externalParticipants,"members":members[]->${memberProjection},"image":image.asset._ref}`,researchedAchievements);}
export async function getPosts(){return read<Post[]>(`*[_type=="post" && defined(publishedAt) && dateTime(publishedAt)<=dateTime(now())]|order(publishedAt desc){_id,title,excerpt,publishedAt,markdown,body,tags,category,"seoDescription":seo.description,"slug":slug.current,"authors":${authorProjection},"cover":cover.asset._ref}`,[]);}
export async function getEvents(){return read<Event[]>(`*[_type=="event"]|order(date desc){_id,title,date,location,mode,description,status,registration,speakers,"slug":slug.current,"members":members[]->${memberProjection},"gallery":gallery[]{caption,"url":image.asset._ref}}`,[]);}
export const getContent=unstable_cache(async()=>{const [members,projects,achievements,posts,events]=await Promise.all([getMembers(),getProjects(),getAchievements(),getPosts(),getEvents()]);return {members,projects,achievements,posts,events}},['public-content'],{revalidate:300,tags:['content','github']});

export type SiteSettings={tagline?:string;description?:string;seo?:{title?:string;description?:string}};
export async function getSettings(){return read<SiteSettings|null>('*[_type=="siteSettings"][0]{tagline,description,seo{title,description}}',null)}

import {draftMode} from 'next/headers';
import {createClient} from 'next-sanity';
import type {Post} from '@/lib/types';
import ArticleBody from '@/components/blog/ArticleBody';
import {PageIntro} from '@/components/ui/Shell';
export const dynamic='force-dynamic';
export const metadata={title:'Private draft preview',robots:{index:false,follow:false},alternates:{canonical:'/preview'}};
export default async function Preview({searchParams}:{searchParams:Promise<{id?:string}>}){const {isEnabled}=await draftMode();if(!isEnabled)return <main id="main" className="page-content"><PageIntro eyebrow="EDITOR ACCESS" title="Private draft preview." description="Enter the preview access secret configured by your project administrator. Preview content is never included in public queries."/><form method="POST" action="/api/preview" className="contact-form"><label>Preview access secret<input name="secret" type="password" required autoComplete="off"/></label><button className="button primary">Open preview session</button></form></main>;
 const {id}=await searchParams;if(!process.env.SANITY_API_READ_TOKEN)return <main id="main" className="page-content"><p>Draft reading is not configured.</p></main>;
 const client=createClient({projectId:process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,dataset:process.env.NEXT_PUBLIC_SANITY_DATASET||'production',apiVersion:'2025-02-19',useCdn:false,token:process.env.SANITY_API_READ_TOKEN,perspective:'drafts'});
 const posts=await client.fetch<Post[]>('*[_type=="post"]{...,"slug":slug.current}',{}, {cache:'no-store'});const p=posts.find(p=>p._id===id);return <main id="main" className="page-content"><p className="eyebrow">PRIVATE PREVIEW · NOT PUBLISHED</p><form action="/api/preview" method="POST"><input type="hidden" name="exit" value="1"/><button className="button secondary">Exit preview</button></form>{p?<><PageIntro eyebrow="DRAFT" title={p.title} description={p.excerpt}/><ArticleBody post={p}/></>:<ul>{posts.map(p=><li key={p._id}><a href={`/preview?id=${encodeURIComponent(p._id)}`}>{p.title}</a></li>)}</ul>}</main>}

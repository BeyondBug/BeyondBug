export const siteUrl=()=> (process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000').replace(/\/$/,'');
export const sanityReady=()=>Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);
export function imageUrl(ref?:string){if(!ref)return undefined;if(ref.startsWith('https://cdn.sanity.io/'))return ref;const match=/^image-(.+)-(\d+x\d+)-(\w+)$/.exec(ref);return match?`https://cdn.sanity.io/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}/${process.env.NEXT_PUBLIC_SANITY_DATASET||'production'}/${match[1]}-${match[2]}.${match[3]}?auto=format&w=1400`:undefined;}

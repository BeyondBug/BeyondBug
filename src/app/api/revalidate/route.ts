import {NextRequest} from 'next/server';
import {parseBody} from 'next-sanity/webhook';
import {revalidateTag} from 'next/cache';
import {claimDelivery,getRedis,bodyText} from '@/lib/security';
export const runtime='nodejs';
export async function POST(request:Request){if(!process.env.SANITY_REVALIDATE_SECRET||!getRedis())return Response.json({error:'Webhook not configured'},{status:503});try{if(Number(request.headers.get('content-length')||'0')>16384)return new Response(null,{status:413});const raw=await bodyText(request,16384);const signedRequest=new NextRequest(request.url,{method:'POST',headers:request.headers,body:raw});const {body,isValidSignature}=await parseBody<{_id:string;_type:string;_rev:string}>(signedRequest,process.env.SANITY_REVALIDATE_SECRET);if(!isValidSignature||!body?._id||!body?._rev)return new Response(null,{status:401});if(body._id.startsWith('drafts.'))return Response.json({ignored:true});const fresh=await claimDelivery(`sanity:${body._id}:${body._rev}`);if(!fresh)return Response.json({duplicate:true});revalidateTag('content',{expire:0});revalidateTag('github',{expire:0});return Response.json({revalidated:true})}catch{return new Response(null,{status:400})}}

import 'server-only';
import {Redis} from '@upstash/redis';
import {Ratelimit} from '@upstash/ratelimit';
import {createHash} from 'node:crypto';
import {siteUrl} from './urls';
let redis:Redis|undefined;
export function getRedis(){if(process.env.UPSTASH_REDIS_REST_URL&&process.env.UPSTASH_REDIS_REST_TOKEN)redis??=Redis.fromEnv();return redis;}
export function trustedOrigin(request:Request){return request.headers.get('origin')===new URL(siteUrl()).origin;}
export async function limited(request:Request){const db=getRedis();if(!db)return process.env.NODE_ENV==='production'?null:true;if(!process.env.RATE_LIMIT_SALT)return null;const ip=request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'unknown';const key=createHash('sha256').update(`${process.env.RATE_LIMIT_SALT}:${ip}`).digest('hex');const limit=new Ratelimit({redis:db,limiter:Ratelimit.slidingWindow(5,'10 m'),prefix:'bb:contact',analytics:false});return (await limit.limit(key)).success;}
export async function claimDelivery(id:string){const db=getRedis();if(!db)return false;return (await db.set(`bb:delivery:${id}`,'1',{nx:true,ex:86400}))==='OK';}
export async function bodyText(request:Request,max=16384){const reader=request.body?.getReader();if(!reader)return '';const parts:Uint8Array[]=[];let total=0;while(true){const {value,done}=await reader.read();if(done)break;total+=value.length;if(total>max){await reader.cancel();throw new Error('Body too large')}parts.push(value)}return Buffer.concat(parts).toString('utf8');}

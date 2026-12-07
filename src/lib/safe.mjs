import {createHmac,timingSafeEqual,createHash} from 'node:crypto';
export function signatureValid(body,signature,secret){if(!secret||!signature)return false;const digest='sha256='+createHmac('sha256',secret).update(body).digest('hex');const a=Buffer.from(digest),b=Buffer.from(signature);return a.length===b.length&&timingSafeEqual(a,b)}
export function externalId(source,id){return 'candidate-'+createHash('sha256').update(`${source}:${id}`).digest('hex').slice(0,40)}
export function escapeXml(value){return String(value??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]))}
export {safeUrl,slugify,terminalResponse} from "./shared.mjs";

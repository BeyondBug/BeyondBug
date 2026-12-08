import type {NextConfig} from 'next';
const csp = ["default-src 'self'", "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob: https://cdn.sanity.io", "font-src 'self' data:", "connect-src 'self' https://challenges.cloudflare.com https://*.api.sanity.io https://*.apicdn.sanity.io wss://*.api.sanity.io", "frame-src 'self' https://*.sanity.io https://challenges.cloudflare.com", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'", "upgrade-insecure-requests"].join('; ');
// TypeScript 5.9 provides the compiler API; keep production type checking enabled.
const config: NextConfig = {
  experimental: {
    useTypeScriptCli: false,
    // Keep peak build memory down on the existing Basic Vercel build machine.
    webpackMemoryOptimizations: true,
    webpackBuildWorker: true,
    cpus: 1,
    staticGenerationMaxConcurrency: 1,
  },poweredByHeader:false,images:{remotePatterns:[{protocol:'https',hostname:'cdn.sanity.io'}]},async redirects(){return [{source:'/rainforest',destination:'/rainforest/index.html',permanent:false}]},async headers(){return [{source:'/:path*',headers:[{key:'Content-Security-Policy',value:csp},{key:'X-Content-Type-Options',value:'nosniff'},{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},{key:'X-Frame-Options',value:'DENY'},{key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'},{key:'Strict-Transport-Security',value:'max-age=63072000; includeSubDomains'}]},{source:'/studio/:path*',headers:[{key:'X-Robots-Tag',value:'noindex, nofollow'}]}]}};
export default config;

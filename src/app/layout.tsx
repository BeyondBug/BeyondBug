import type {Metadata} from 'next';
import ForestBackdrop from '@/components/forest/ForestBackdrop';
import {Header,Footer} from '@/components/ui/Shell';
import {getSettings} from '@/lib/content';
import {siteUrl} from '@/lib/urls';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/inter/400.css';
import '@fontsource/jetbrains-mono/400.css';
import './globals.css';
const baseMetadata:Metadata={metadataBase:new URL(siteUrl()),title:{default:'BeyondBug — Beyond the Bugs. Beyond the Limits.',template:'%s | BeyondBug'},description:'Four curious minds building, breaking and securing the digital world. Explore BeyondBug: cybersecurity, open source, CTFs and community.',alternates:{canonical:'/'},openGraph:{title:'BeyondBug — The Digital Cyber Forest',description:'Four minds. One swarm.',type:'website',images:['/opengraph-image']},twitter:{card:'summary_large_image'},icons:{icon:'/branding/mark.svg'}};
export async function generateMetadata():Promise<Metadata>{const settings=await getSettings();return {...baseMetadata,title:settings?.seo?.title?{default:settings.seo.title,template:'%s | BeyondBug'}:baseMetadata.title,description:settings?.seo?.description||settings?.description||baseMetadata.description}}
export default function RootLayout({children}:{children:React.ReactNode}){const schema={'@context':'https://schema.org','@type':'Organization',name:'BeyondBug',url:siteUrl(),email:'gobeyondbug@gmail.com',sameAs:['https://github.com/BeyondBug/','https://www.linkedin.com/company/beyoundbug']};return <html lang="en"><body><ForestBackdrop/><a className="skip-link" href="#main">Skip to content</a><Header/>{children}<Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/></body></html>}

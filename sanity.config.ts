'use client';
import {defineConfig} from 'sanity';
import {structureTool} from 'sanity/structure';
import {schemaTypes} from './src/sanity/schemas';
import {PromoteCandidate} from './src/sanity/PromoteCandidate';
export default defineConfig({name:'beyondbug',title:'BeyondBug · Forest Control',projectId:process.env.NEXT_PUBLIC_SANITY_PROJECT_ID||'unconfigured',dataset:process.env.NEXT_PUBLIC_SANITY_DATASET||'production',basePath:'/studio',plugins:[structureTool()],schema:{types:schemaTypes},document:{actions:(prev,context)=>context.schemaType==='achievementCandidate'?[PromoteCandidate,...prev]:prev}});

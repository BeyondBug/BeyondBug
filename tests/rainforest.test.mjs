import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import vm from 'node:vm';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import config from '../next.config.ts';
const root=fileURLToPath(new URL('../',import.meta.url));
const html=await readFile(new URL('../public/rainforest/index.html',import.meta.url),'utf8');
const script=await readFile(new URL('../public/rainforest/experience.js',import.meta.url),'utf8');

function harness({reduce=false,large=true,childHeight=120}={}){
 const frames=new Map();let nextFrame=1;const listeners={};const media={};
 const classes=new Set();const classList={toggle(name,on){if(on)classes.add(name);else classes.delete(name);},remove(name){classes.delete(name);}};
 const node=()=>({style:{removeProperty(name){delete this[name];}},dataset:{}});
 const moving=[];
 const stages=[4,3,3].map((count,index)=>{
  const selectors=Object.fromEntries(['.band','.brush-l','.brush-r','.door-l','.door-r','.dhead','.dintro'].map(key=>[key,node()]));
  const planes=[-60,-22,38,56].map(depth=>({...node(),dataset:{depth:String(depth),scale:'1'}}));
  const tabs=Array.from({length:count},node);
  const spread={children:[{offsetHeight:40},...tabs.map(()=>({offsetHeight:childHeight}))]};
  moving.push(...Object.values(selectors),...planes,...tabs);
  return {dataset:{windows:JSON.stringify(Array.from({length:count},(_,i)=>[.4+i*.1,.56+i*.1]))},offsetHeight:5600,
   getBoundingClientRect:()=>({top:1000+index*5600-window.scrollY,bottom:6600+index*5600-window.scrollY}),
   querySelector:selector=>selector==='.spread'?spread:selectors[selector],
   querySelectorAll:selector=>selector==='.plane'?planes:selector==='.tab'?tabs:[],selectors,tabs};
 });
 const hero={'.l-base':node(),'.l-mid':node(),'.l-front':node()};moving.push(...Object.values(hero));
 const document={documentElement:{classList},hidden:false,querySelectorAll:selector=>selector==='.stage'?stages:moving,querySelector:selector=>hero[selector],addEventListener:(name,callback)=>{listeners[name]=callback;}};
 const window={innerHeight:1000,scrollY:0,
  matchMedia:query=>{const result={matches:query.includes('prefers-reduced-motion')?reduce:large,addEventListener(type,callback){this.change=callback;}};media[query.includes('prefers-reduced-motion')?'reduce':'large']=result;return result;},
  requestAnimationFrame:callback=>{const id=nextFrame++;frames.set(id,callback);return id;},cancelAnimationFrame:id=>frames.delete(id),
  getComputedStyle:()=>({paddingTop:'20px',paddingBottom:'20px',rowGap:'14px',marginTop:'0px',marginBottom:'0px'}),
  addEventListener:(name,callback)=>{listeners[name]=callback;}};
 new vm.Script(script).runInNewContext({document,window},{timeout:1000,contextCodeGeneration:{strings:false,wasm:false}});
 const flush=()=>{const queued=[...frames.values()];frames.clear();queued.forEach(callback=>callback());};
 return {window,document,classes,media,listeners,frames,hero,stages,flush};
}

test('rainforest entry redirects to the actual file and all asset references resolve',async()=>{
 const redirect=(await config.redirects()).find(rule=>rule.source==='/rainforest');
 assert.equal(redirect.destination,'/rainforest/index.html');
 const sources=[...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map(match=>match[1]).filter(url=>url.startsWith('/rainforest/'));
 sources.push(...[...html.matchAll(/url\('([^']+)'\)/g)].map(match=>match[1]));
 const fonts=await readFile(resolve(root,'public/rainforest/fonts/fonts.css'),'utf8');
 for(const match of fonts.matchAll(/url\(([^)]+)\)/g))sources.push('/rainforest/fonts/'+match[1]);
 for(const source of new Set(sources))await access(resolve(root,'public',source.slice(1)));
 const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]));
 for(const match of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.has(match[1]),`Missing #${match[1]}`);
 assert.match(html,/href="\/achievements"/);assert.match(html,/href="\/blog"/);
 assert.equal([...html.matchAll(/<h1\b/g)].length,1);
 const lazy=[...html.matchAll(/<img\b[^>]+>/g)].filter(match=>match[0].includes('loading="lazy"'));
 assert.equal(lazy.length,62);
});

test('reduced-motion and small screens keep readable default layout without scheduling animation',()=>{
 for(const options of [{reduce:true},{large:false}]){
  const env=harness(options);
  assert.equal(env.classes.has('motion-tour'),false);assert.equal(env.frames.size,0);
  env.window.scrollY=3000;env.listeners.scroll();assert.equal(env.frames.size,0);
 }
});

test('content that cannot fit falls back to normal document flow',()=>{
 const env=harness({childHeight:300});assert.equal(env.classes.has('motion-tour'),false);assert.equal(env.frames.size,0);
});

test('desktop frames are coalesced and original hero ratios are retained',()=>{
 const env=harness();assert.equal(env.classes.has('motion-tour'),true);env.flush();
 env.window.scrollY=320;for(let i=0;i<100;i++)env.listeners.scroll();assert.equal(env.frames.size,1);
 env.flush();assert.equal(env.hero['.l-base'].style.transform,'translateY(200px)');assert.equal(env.hero['.l-mid'].style.transform,'translateY(128px)');
 assert.equal(env.stages[2].selectors['.band'].style.transform,undefined);
});

test('preference changes and tab visibility cancel frames and reset inline motion',()=>{
 const env=harness();env.flush();env.window.scrollY=320;env.listeners.scroll();env.flush();
 env.media.reduce.matches=true;env.media.reduce.change();
 assert.equal(env.classes.has('motion-tour'),false);assert.equal(env.frames.size,0);assert.equal(env.hero['.l-base'].style.transform,undefined);
 env.media.reduce.matches=false;env.media.reduce.change();assert.equal(env.frames.size,1);
 env.document.hidden=true;env.listeners.visibilitychange();assert.equal(env.frames.size,0);
 env.document.hidden=false;env.listeners.visibilitychange();assert.equal(env.frames.size,1);
});

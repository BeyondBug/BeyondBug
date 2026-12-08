import {test,expect} from '@playwright/test';
test('forest, navigation and complete public routes',async({page})=>{await page.goto('/');await expect(page.getByRole('heading',{name:'BeyondBug',exact:true})).toBeVisible();await expect(page.locator('.forest-layer')).toHaveCount(3);await expect(page.locator('canvas')).toBeVisible();await page.screenshot({path:`artifacts/home-${test.info().project.name}.png`,fullPage:true});for(const route of ['/about','/team','/team/harish-kumar','/team/jashwanth-mahalingam','/team/karan-rj','/team/kadhiravan','/projects','/projects/concord','/achievements','/blog','/events','/ecosystem','/privacy','/studio']){const response=await page.goto(route);expect(response?.status(),route).toBe(200);await expect(page.locator('#main')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route).toBe(true)}});
test('project filtering and searching',async({page})=>{await page.goto('/projects');await page.getByRole('button',{name:'Cloud',exact:true}).click();await expect(page.getByRole('heading',{name:'TerraSecure'})).toBeVisible();await expect(page.getByRole('heading',{name:'Concord'})).toHaveCount(0);await page.getByRole('button',{name:'All',exact:true}).click();await page.getByRole('searchbox').fill('Concord');await expect(page.locator('.project-row')).toHaveCount(1)});
test('safe optional terminal',async({page})=>{await page.goto('/');await page.getByLabel('Terminal command').fill('sudo beyondbug');await page.getByRole('button',{name:'Run simulated command'}).click();await expect(page.getByRole('log')).toContainText('Welcome to the swarm.');await page.getByLabel('Terminal command').fill('process.exit(1)');await page.getByRole('button',{name:'Run simulated command'}).click();await expect(page.getByRole('log')).toContainText('Command not found')});
test('reduced motion, ecosystem controls and keyboard entry',async({page})=>{await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');await page.keyboard.press('Tab');await expect(page.getByRole('link',{name:'Skip to content'})).toBeFocused();await page.goto('/ecosystem');await page.getByLabel('Forest life').selectOption('Skeleton');await page.getByRole('button',{name:'Meet an inhabitant'}).click();await expect(page.getByRole('status')).toContainText('Beetles protect');await page.screenshot({path:`artifacts/ecosystem-${test.info().project.name}.png`})});
test('contact errors and unsigned webhooks',async({request})=>{const invalid=await request.post('/api/contact',{headers:{Origin:'http://127.0.0.1:3000'},data:{name:'x'}});expect(invalid.status()).toBe(400);const cross=await request.post('/api/contact',{headers:{Origin:'https://untrusted.example'},data:{}});expect(cross.status()).toBe(403);for(const route of ['/api/revalidate','/api/webhooks/github']){const response=await request.post(route,{data:{}});expect([401,503]).toContain(response.status())}});
test('missing content and machine readable feeds',async({page,request})=>{const r=await page.goto('/blog/no-such-post');expect(r?.status()).toBe(404);for(const route of ['/rss.xml','/robots.txt','/sitemap.xml'])expect((await request.get(route)).status()).toBe(200)});
test('researched milestones and Harish GitHub attribution are public',async({page})=>{
 await page.goto('/team/harish-kumar');
 await expect(page.locator('main a[href="https://github.com/Harishkumar-47"]')).toBeVisible();
 await page.goto('/achievements');
 await expect(page.getByRole('heading',{name:'SecLeaf Q4 CTF 2026',exact:true})).toBeVisible();
 const apocalypse=page.locator('.timeline article').filter({has:page.getByRole('heading',{name:'Cyber Apocalypse CTF 2026',exact:true})});
 await expect(apocalypse).toContainText('X3n_F0rc3');
 await expect(apocalypse).toContainText('Harish Kumar VS');
 await expect(apocalypse).not.toContainText('Jashwanth Mahalingam');
 await expect(apocalypse).toContainText('Reported in a public team / member announcement');
 await expect(page.locator('.site-forest')).toHaveCSS('position','fixed');
 await expect(page.locator('.reference-base')).toHaveCSS('background-image',/reference\/layer-base/);
});

test('ambient inhabitants stay inside the forest and controls remain accessible',async({page})=>{
 await page.goto('/');
 const floor=page.locator('.reference-hero .forest-floor');
 await expect(floor.locator('canvas')).toBeVisible();
 const bounds=await floor.boundingBox();
 expect(bounds).not.toBeNull();
 expect(bounds!.height).toBeLessThanOrEqual(page.viewportSize()!.height*.3);
 const control=page.getByLabel('Forest life');
 await expect(control).toBeVisible();
 expect(await control.evaluate(node=>node.closest('[aria-hidden="true"]'))).toBeNull();
 await control.selectOption('Disabled');
 await expect(control).toHaveValue('Disabled');
 await control.selectOption('Normal');
});

test('reference layers preserve their pixel scroll ratios',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('/');
 await expect(page.locator('.reference-base')).toHaveCSS('background-image',/reference\/layer-base/);
 const offset=Math.round(page.viewportSize()!.height*.4);
 await page.evaluate(y=>scrollTo(0,y),offset);
 for(const [selector,divisor] of [['.reference-base',1.6],['.reference-middle',2.5],['.reference-front',5.7],['.reference-title-layer',2]] as const){
  await expect.poll(async()=>page.locator(selector).evaluate((node,d)=>{
   const y=new DOMMatrixReadOnly(getComputedStyle(node).transform).m42;
   return Math.abs(y-window.scrollY/d);
  },divisor)).toBeLessThan(3);
 }
 await page.screenshot({path:`artifacts/reference-scroll-${test.info().project.name}.png`});
});

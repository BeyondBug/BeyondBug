import {test,expect} from '@playwright/test';

test('rainforest entry redirects and provides current content links',async({page,request})=>{
 const response=await request.get('/rainforest',{maxRedirects:0});
 expect(response.status()).toBe(307);expect(response.headers().location).toBe('/rainforest/index.html');
 await page.goto('/rainforest');await expect(page).toHaveURL(/\/rainforest\/index\.html$/);
 await expect(page.getByRole('heading',{name:'BeyondBug',exact:true})).toBeVisible();
 await expect(page.locator('.nav a[href="/blog"]')).toHaveText('Field Notes');
 await expect(page.locator('.nav a[href="/achievements"]')).toHaveText('Achievements');
});

test('short mobile screens show every complete profile card',async({page})=>{
 await page.setViewportSize({width:375,height:667});await page.goto('/rainforest');
 await page.evaluate(()=>document.fonts.ready);await expect(page.locator('html')).not.toHaveClass(/motion-tour/);
 for(const card of await page.locator('.tab').all()){
  await card.scrollIntoViewIfNeeded();await expect(card).toHaveCSS('opacity','1');
  const bounds=await card.boundingBox();expect(bounds).not.toBeNull();
  expect(bounds!.y).toBeGreaterThanOrEqual(-1);expect(bounds!.y+bounds!.height).toBeLessThanOrEqual(668);
 }
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await page.screenshot({path:`artifacts/rainforest-mobile-${test.info().project.name}.png`});
 await page.goto('/rainforest');
 await page.locator('.tour-menu summary').focus();await page.keyboard.press('Enter');
 await expect(page.getByRole('navigation',{name:'Mobile tour navigation'})).toBeVisible();
});

test('reduced motion remains readable before and after scrolling',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.setViewportSize({width:1440,height:1000});
 await page.goto('/rainforest');await expect(page.locator('html')).not.toHaveClass(/motion-tour/);
 await page.locator('[data-tab="kadhir"]').scrollIntoViewIfNeeded();
 await expect(page.locator('[data-tab="kadhir"]')).toHaveCSS('opacity','1');
 await expect(page.locator('.l-base')).toHaveCSS('transform','none');
});

test('without JavaScript the tour content remains readable',async({browser})=>{
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:375,height:667}});
 try{
  const page=await context.newPage();await page.goto('http://127.0.0.1:3000/rainforest');
  await expect(page.locator('.tab').first()).toHaveCSS('opacity','1');
  await expect(page.locator('.tab').last()).toHaveCSS('opacity','1');
 }finally{await context.close();}
});

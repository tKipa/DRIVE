'use strict';
// Optional browser regression checks; CI installs Playwright for this test.
// Run against the local build with: node tests/layout.test.cjs
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { chromium } = require('playwright');

(async () => {
  const port = 4175;
  const server = spawn(process.execPath, ['scripts/serve.cjs'], {
    env: { ...process.env, PORT: String(port) }, stdio: ['ignore','pipe','inherit']
  });
  let browser;
  try {
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('Local server startup timeout')), 15000);
      server.once('error', reject);
      server.stdout.on('data', (chunk) => {
        if (String(chunk).includes('DRIVE demo:')) { clearTimeout(timeout); resolve(); }
      });
    });
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto('http://127.0.0.1:' + port);
    await page.waitForFunction(() => document.querySelector('#stateLabel')?.textContent === 'PLACE YOUR BETS');
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.evaluate(() => document.fonts.check('italic 700 40px Race') && document.fonts.check('700 16px Dash')));
    assert.equal(await page.locator('#track').count(),1);
    assert.equal(await page.locator('iframe').count(),0);
    const sizes = [[2560,1440],[1920,1080],[1440,900],[1280,720],[960,900],[720,900],[681,700],[680,700],[640,700],[1024,500],[430,932],[390,844],[375,667],[320,568],[844,390]];
    for (const [width,height] of sizes) {
      await page.setViewportSize({width,height});
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const m = await page.evaluate(() => {
        const rect = selector => {
          const {x,y,width,height,right,bottom} = document.querySelector(selector).getBoundingClientRect();
          return {x,y,width,height,right,bottom};
        };
        return { viewport: innerWidth, scrollWidth: document.documentElement.scrollWidth,
          scrollHeight: document.documentElement.scrollHeight, main: rect('main'), stage: rect('.stage'),
          canvas: rect('#gauge'), dial: rect('.gauge-wrap'), readout: rect('.gauge-readout'), controls: rect('.controls'),
          reverse: rect('#reverseAction'), drive: rect('#driveAction'), session: rect('.session'),
          counter: !!document.querySelector('#roundId, .flag') || /\bround\b/i.test(document.querySelector('.shell').innerText), footer: !!document.querySelector('footer'), wallet: rect('.wallet'), menu: rect('#menuButton') };
      });
      const label = width+'×'+height;
      assert.ok(m.scrollWidth <= width+1, label+' horizontal overflow '+JSON.stringify(m));
      assert.ok(m.canvas.width > 170 && m.canvas.height > 80, label+' canvas too small '+JSON.stringify(m.canvas));
      assert.equal(m.counter, false, label+' unexpected round text');
      assert.equal(m.footer, false, label+' unexpected page footer');
      assert.ok(m.stage.bottom <= m.main.bottom+1, label+' stage overflow');
      assert.ok(m.reverse.width >= 60 && m.drive.width >= 60 && m.reverse.height >= 45 && m.drive.height >= 45, label+' action targets too small');
      assert.ok(m.wallet.right <= m.menu.x+1, label+' wallet overlaps menu');
      if (width>680) {
        assert.ok(m.canvas.bottom <= m.readout.y+1, label+' overlapping desktop readout');
        assert.ok(m.stage.right <= m.controls.x+1, label+' desktop columns overlap');
        assert.ok(m.controls.bottom <= m.session.y+1, label+' session overlaps controls');
        assert.ok(m.drive.bottom <= m.session.y+1, label+' drive controls overlap session');
      } else {
        assert.equal(m.dial.height,260,label+' mobile dial height changed');
        assert.equal(m.stage.x,9,label+' mobile side spacing changed');
        assert.ok(m.canvas.bottom <= m.readout.y+1 && m.readout.bottom <= m.dial.bottom+1, label+' mobile readout outside dial or overlapping needle');
        assert.ok(m.stage.bottom <= m.controls.y+1, label+' mobile stage overlaps controls');
        assert.ok(m.reverse.right <= m.drive.x+1, label+' mobile directions overlap');
        assert.ok(m.controls.bottom <= m.session.y+1, label+' mobile session overlaps controls');
      }
      console.log('PASS',label,'no horizontal overflow, readable gauge, distinct controls');
    }
    await page.setViewportSize({width:390,height:844});
    await page.locator('[data-mode="hard"]').click();
    assert.equal(await page.locator('[data-mode="hard"]').getAttribute('aria-pressed'),'true');
    await page.locator('#sound').click();
    await page.locator('#menuButton').click();
    assert.equal(await page.locator('#soundToggle').getAttribute('aria-checked'),'true');
    await page.locator('#soundToggle').click();
    assert.equal(await page.locator('#sound').getAttribute('aria-pressed'),'false');
    await page.locator('#menuRules').click();
    assert.match(await page.locator('#modalTitle').textContent(), /HOW TO PLAY/);
    await page.setViewportSize({width:1280,height:720});
    assert.ok(await page.locator('#modal').isVisible());
    await page.locator('#closeModal').click();
    assert.equal(errors.length,0,errors.join('\n'));
    console.log('PASS live viewport resizing and menu interaction');
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
})().catch(e => { console.error(e); process.exitCode=1; });

import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { chromium, expect } from '@playwright/test';

const root = resolve('storybook-static');
const output = resolve('test-results/visual-workbench');
mkdirSync(output, { recursive: true });
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff', '.jpg': 'image/jpeg' };
const server = createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname);
  const path = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!path.startsWith(root + sep) || !existsSync(path) || !statSync(path).isFile()) {
    response.writeHead(404).end(); return;
  }
  response.setHeader('Content-Type', mime[extname(path)] || 'application/octet-stream');
  response.setHeader('Content-Security-Policy', "connect-src 'self';");
  createReadStream(path).pipe(response);
});
await new Promise((resolveListen) => server.listen(0, '127.0.0.1', resolveListen));
const base = 'http://127.0.0.1:' + server.address().port;
const entries = Object.values(JSON.parse(readFileSync(root + '/index.json', 'utf8')).entries);
const storyId = (suffix) => {
  const entry = entries.find((item) => item.id.endsWith('--' + suffix) && item.title.includes('Ateliê visual'));
  assert.ok(entry, 'História não encontrada: ' + suffix); return entry.id;
};
const cases = [
  ['radar-atual',1366,768], ['radar-polido',1366,768], ['radar-atual',1920,1080], ['radar-polido',1920,1080],
  ['carteira-atual',1366,768], ['carteira-polida',1366,768], ['carteira-pessoal',1366,768], ['administracao',1366,768],
  ['painel-detalhes',1366,768], ['carteira-vazia',1366,768], ['login-canonico',1366,768], ['recuperacao-de-senha',1366,768],
  ['radar-polido',1280,800], ['radar-polido',2560,1440], ['radar-polido',390,844], ['carteira-polida',390,844],
  ['carteira-polida',1920,1080], ['painel-ilustrativo',1366,768], ['painel-ilustrativo',390,844],
];
const report = [];
let browser;
try {
  browser = await chromium.launch({ headless: true });
  for (const [name,width,height] of cases) {
    const context = await browser.newContext({ viewport: {width,height}, deviceScaleFactor: 1, reducedMotion:'reduce' });
    const page = await context.newPage();
    const external = [], errors = [], failed = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
    page.on('response', (response) => { if (response.status() >= 400) failed.push(response.status() + ' ' + response.url()); });
    await page.route('**/*', async (route) => {
      if (!route.request().url().startsWith(base + '/')) {
        external.push(route.request().url()); await route.abort();
      } else await route.continue();
    });
    const item = { name,width,height,external,errors,failed };
    try {
      await page.goto(base + '/iframe.html?id=' + encodeURIComponent(storyId(name)) + '&viewMode=story');
      const finance = name === 'painel-ilustrativo';
      const login = name === 'login-canonico';
      const recovery = name === 'recuperacao-de-senha';
      const expected = finance ? '.finance-exploration h1' : login ? '.monumental-login-heading h1' : recovery ? '.login-split-container' : '.ct-shell .title-area h1';
      await expect(page.locator(expected)).toBeVisible({ timeout: 15000 });
      if (name === 'administracao') await expect(page.getByText('Analista demonstração A',{exact:true}).first()).toBeVisible();
      if (name === 'painel-detalhes') await expect(page.getByRole('dialog')).toBeVisible();
      if (name === 'carteira-polida' || name === 'carteira-atual') await expect(page.locator('.demandas-table tbody tr')).toHaveCount(50);
      if (name === 'carteira-pessoal') await expect(page.locator('.demandas-table tbody tr')).toHaveCount(25);
      if (name === 'radar-polido' || name === 'radar-atual') await expect(page.locator('.governance-donut-number')).toHaveText('96');
      await page.evaluate('document.fonts.ready');
      await page.waitForTimeout(350);
      const pageOverflow = await page.evaluate('document.documentElement.scrollWidth > innerWidth + 1');
      assert.equal(pageOverflow, false, name + ': overflow global');
      if (name === 'radar-polido') {
        const cdp = await context.newCDPSession(page);
        await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
        const { root: doc } = await cdp.send('DOM.getDocument');
        const { nodeId } = await cdp.send('DOM.querySelector',{nodeId:doc.nodeId,selector:'.governance-header-copy h1'});
        const { fonts } = await cdp.send('CSS.getPlatformFontsForNode',{nodeId});
        item.fonts = fonts;
        assert.ok(fonts.some((font) => font.isCustomFont && font.familyName === 'Inter'), 'Fonte Inter não utilizada');
      }
      await page.screenshot({path:output+'/'+name+'-'+width+'.png',animations:'disabled'});
      if ((name==='carteira-polida' || name==='carteira-atual') && width===1366) {
        await page.locator('.table-card').scrollIntoViewIfNeeded();
        await page.screenshot({path:output+'/'+name+'-tabela-'+width+'.png',animations:'disabled'});
      }
      if (name==='carteira-polida' && width===1366) {
        await page.getByRole('button',{name:'Nova demanda',exact:true}).click();
        await expect(page.getByRole('dialog')).toBeVisible();
        await page.screenshot({path:output+'/formulario-nova-demanda-1366.png',animations:'disabled'});
        await page.getByRole('button',{name:/fechar nova demanda/i}).click();
        await expect(page.getByRole('dialog')).toHaveCount(0);
      }
      if (finance) {
        await page.getByLabel('Recorte demonstrativo').selectOption('Formação e desenvolvimento');
        await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','75');
      }
      assert.deepEqual(external, [], name + ': tentativa de acesso externo');
      assert.deepEqual(errors, [], name + ': erros de console');
      assert.deepEqual(failed, [], name + ': recursos não carregados');
      item.passed = true;
    } catch (error) {
      item.passed = false; item.error = error.message;
      await page.screenshot({path:output+'/'+name+'-'+width+'-failure.png'}).catch(()=>{});
    } finally {
      report.push(item); await context.close();
    }
  }
} finally {
  await browser?.close(); server.close();
  writeFileSync(output+'/results.json',JSON.stringify(report,null,2));
}
for (const item of report) console.log((item.passed?'PASS':'FAIL')+' '+item.name+' '+item.width+'x'+item.height+(item.error?' '+item.error:''));
assert.equal(report.filter((item)=>!item.passed).length,0,'Falhas no ateliê visual');

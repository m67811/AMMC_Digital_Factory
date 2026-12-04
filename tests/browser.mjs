import {chromium} from '@playwright/test'
import {mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--ignore-gpu-blocklist']})
try {
const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1})
const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
await page.goto(process.env.APP_URL||'http://127.0.0.1:5173',{waitUntil:'networkidle',timeout:120000});await page.locator('.map-label.selected').waitFor({timeout:120000})
mkdirSync('docs/screenshots',{recursive:true});await page.screenshot({path:'docs/screenshots/overview.png',timeout:120000})
assert.equal(await page.locator('.time code').innerText(),'00:00:00')
await page.getByTitle('Один шаг').click();assert.equal(await page.locator('.time code').innerText(),'00:00:01')
await page.getByRole('button',{name:'Пуск',exact:true}).click();await page.waitForTimeout(1400);await page.getByRole('button',{name:'Пауза',exact:true}).click()
await page.getByRole('button',{name:'Слои',exact:true}).click();await page.getByLabel('Технологические теги').uncheck();await page.getByTitle('Закрыть').click();assert.equal(await page.locator('.map-label').count(),0)
await page.getByRole('button',{name:'Слои',exact:true}).click();await page.getByLabel('Технологические теги').check();await page.getByTitle('Закрыть').click()
await page.getByLabel('Поиск объектов').fill('PU-402');await page.locator('.branches button').click();assert.equal(await page.locator('.tagline code').innerText(),'PU-402');await page.getByLabel('Поиск объектов').fill('')
await page.getByRole('button',{name:'SCADA',exact:true}).click();await page.locator('.diagram svg').last().waitFor();await page.screenshot({path:'docs/screenshots/scada.png'})
await page.getByRole('button',{name:'Управление',exact:true}).click();await page.getByRole('button',{name:'Остановить агрегат'}).click();await page.getByTitle('Закрыть').click()
await page.locator('nav').getByRole('button',{name:'Аналитика'}).click();await page.locator('.trendchart canvas').waitFor();await page.screenshot({path:'docs/screenshots/analytics.png'});await page.getByRole('button',{name:'Сохранить опыт'}).click();await page.getByRole('button',{name:'Сравнить опыт'}).click();await page.getByRole('button',{name:'Воспроизвести'}).waitFor();const dl=page.waitForEvent('download');await page.getByRole('button',{name:'CSV',exact:true}).click();assert.match((await dl).suggestedFilename(),/csv$/);await page.getByTitle('Закрыть').click()
await page.getByRole('button',{name:'Открыть цифровой двойник'}).click();await page.locator('.largeModel canvas').waitFor();await page.screenshot({path:'docs/screenshots/explorer.png'});await page.getByTitle('Закрыть').click()
assert.deepEqual(errors,[]);console.log('Browser checks passed. Renderer:',await page.locator('canvas').first().evaluate(c=>{const gl=c.getContext('webgl2');return gl?.getParameter(gl.RENDERER)}))
}finally{await browser.close()}


import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright'
import { preview } from 'vite'

const server = await preview({ preview: { host: '127.0.0.1', port: 4187 } })
const browser = await chromium.launch({
  executablePath:
    process.env.CHROMIUM_PATH || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined),
})
const errors = []
async function play(width, height) {
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: width < 500 })
  page.setDefaultTimeout(3500)
  page.on('pageerror', (err) => errors.push(err.message))
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(response.url())
  })
  const selector = (action) => '[data-action="' + action + '"]'
  const click = async (action) => {
    const scope = (await page.locator('dialog').isVisible()) ? 'dialog ' : 'main '
    const el = page.locator(scope + selector(action) + ':visible').first()
    if (width < 500) await el.tap()
    else await el.click()
  }
  const shot = async (id) => {
    if (!process.env.SHOTS) return
    await page.waitForTimeout(600)
    await page.screenshot({ path: process.env.SHOTS + '/' + id + width + '.jpg' })
  }
  const state = () => page.evaluate(() => JSON.parse(localStorage.getItem('tokyo-blues.auto')).game)
  async function finish(id) {
    assert.equal((await state()).active, id)
    await page.evaluate(() => {
      for (let i = 0; i < 100 && document.querySelector('.line'); i++) {
        const button = document.querySelector('[data-action="night"], [data-action="choose:1"]')
        if (button) button.click()
        else document.querySelector('.line').click()
      }
    })
    assert.ok((await state()).done.includes(id))
  }
  const move = async (p) => {
    if ((await state()).place) await click('map')
    await click('visit:' + p)
  }
  const puzzle = async (keys) => {
    await click('key:0')
    await click('reset')
    for (const k of keys) await click('key:' + k)
    await click('solve')
  }
  const url = server.resolvedUrls.local[0] + (process.env.STANDALONE ? 'Tokyo-Blues.html' : '')
  if (process.env.STANDALONE)
    await page.route('**/*', (route) => {
      if (route.request().url() === url) return route.continue()
      errors.push('Unexpected network request: ' + route.request().url())
      return route.abort()
    })
  await page.goto(url)
  await page.waitForSelector('h1')
  await page.waitForTimeout(900)
  await shot('title')
  await click('settings')
  await page.locator('[name=speed]').press('End')
  await click('mute')
  await click('close')
  await click('new')
  await shot('classroom')
  const line = page.locator('.line')
  const transparent = 'rgba(0, 0, 0, 0)'
  assert.equal(await line.evaluate((el) => getComputedStyle(el).webkitTapHighlightColor), transparent)
  if (width < 500) {
    await line.tap()
  } else {
    await line.hover()
    await page.mouse.down()
    assert.equal(await line.evaluate((el) => getComputedStyle(el).backgroundColor), transparent)
    await page.mouse.up()
  }
  assert.equal((await state()).line, 1)
  await click('prev')
  assert.equal((await state()).line, 0)
  await click('skip')
  assert.equal((await state()).line, 2)
  await page.evaluate(() => {
    for (let i = 0; i < 80 && !document.querySelector('[data-art=witch]'); i++) {
      if (!document.querySelector('.line')) throw Error('missed transformation')
      document.querySelector('.line').click()
    }
  })
  assert.equal(await page.locator('#scene').getAttribute('data-art'), 'witch')
  await shot('witch')
  await finish('intro')
  await shot('map')
  await move('store')
  await shot('place')
  await click('event:coffee')
  await finish('coffee')
  await click('event:receipt')
  await click('menu')
  await click('slots')
  await click('save:1')
  await click('close')
  await page.reload()
  await click('continue')
  assert.equal((await state()).active, 'receipt')
  await finish('receipt')
  await click('slots')
  await click('load:1')
  await click('read:1')
  await finish('receipt')
  for (const [place, id] of [
    ['river', 'call'],
    ['station', 'ticket'],
  ]) {
    await move(place)
    await click('event:' + id)
    if (id === 'ticket') {
      await page.locator('[name=tilt]').press('Home')
      for (let i = 0; i < 31; i++) await page.locator('[name=tilt]').press('ArrowRight')
      await shot('ticket')
      await click('solve')
    }
    await finish(id)
  }
  await page.locator('footer [data-action=board]').click()
  await shot('board')
  await click('event:order')
  await puzzle([1, 0, 2])
  await finish('order')
  await move('station')
  await click('event:score')
  await finish('score')
  await move('books')
  await click('event:tape')
  await puzzle([1, 2, 0])
  await finish('tape')
  for (const [place, id] of [
    ['bridge', 'hers'],
    ['river', 'mine'],
  ]) {
    await move(place)
    await click('event:' + id)
    await finish(id)
  }
  await page.locator('footer [data-action=board]').click()
  await click('event:split')
  await puzzle([1, 0])
  await finish('split')
  await move('bridge')
  await click('event:umbrella')
  await finish('umbrella')
  await click('hall')
  await shot('hall')
  await click('pick:call')
  await click('pick:receipt')
  await click('infer')
  assert.equal((await state()).deductions.length, 0)
  await click('pick:note')
  await click('pick:echo')
  await click('infer')
  await page.reload()
  await click('continue')
  assert.deepEqual((await state()).deductions, ['wish'])
  await click('hall')
  await click('pick:thread')
  await click('pick:split')
  await click('infer')
  await click('deductions')
  await click('pick:wish')
  await click('pick:before')
  await shot('conclusion')
  await click('present')
  await click('finish')
  assert.equal((await state()).answers.verdict, 'mirror')
  await finish('end')
  await shot('end')
  assert.match(await page.locator('.ending').innerText(), /363/)
  await click('log')
  await click('history:end')
  assert.match(await page.locator('dialog').innerText(), /接受你的邀请/)
  await click('close')
  await click('retry')
  await click('reconsider')
  assert.deepEqual((await state()).deductions, ['wish', 'before'])
  await click('hall')
  await click('pick:tape')
  await click('pick:letter')
  await click('infer')
  await click('deductions')
  await click('pick:trace')
  await click('pick:before')
  await click('present')
  await click('finish')
  assert.equal((await state()).answers.verdict, 'reunion')
  await finish('end')
  await page.close()
  console.log(width + 'x' + height + ' finished')
}
try {
  await Promise.all([play(1366, 768), play(390, 844)])
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await server.close()
}

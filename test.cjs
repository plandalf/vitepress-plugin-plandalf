const assert = require('node:assert/strict')
const { settings, element } = require('./markup')
const config = settings({}, 'config')
assert.equal(config.src, 'https://admin.plandalf.dev/js/plandalf-sdk.js')
for (const options of [
  { host: '-a.plandalf.dev' },
  { host: 'a.plandalf.dev/path' },
  { mode: 'bad' },
  { loadOnEveryPage: 'false' },
])
  assert.throws(() => settings(options, 'config'), /config/)
for (const options of [
  { slug: 'bad slug' },
  { size: 'big' },
  { timer: '?' },
  { align: 'center' },
  { frame: 'banner' },
  { unknown: 1 },
])
  assert.throws(
    () => element('BuyButton', { slug: 'ok', ...options }, config, 'page.md'),
    /page.md/,
  )
assert.equal(
  element('Checkout', { slug: 'https://shop.test/c/demo/?x' }, config)[1][
    'data-plandalf-mount'
  ],
  'demo',
)
assert.equal(
  element('DeadlineTimer', { slug: 'demo' }, config)[1]['data-plandalf-frame'],
  'inline',
)
const scripts = []
globalThis.document = {
  querySelector: () => scripts[0],
  createElement: () => ({}),
  head: { appendChild: (s) => scripts.push(s) },
}
const { load } = require('./client')
load(config.src)
load(config.src)
assert.deepEqual(scripts, [{ src: config.src, async: true }])

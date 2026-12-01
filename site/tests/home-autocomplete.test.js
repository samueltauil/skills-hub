import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { findSuggestions, initHomeAutocomplete } from '../src/scripts/home-autocomplete.js';

const skill = (id, name, extra = {}) => ({ id, name, category: 'Testing', source: 'example/skills', tags: [], ...extra });
const catalog = [
  skill('extra-playwright', 'Extra Playwright Tools'),
  skill('playwright-tests', 'Playwright Tests'),
  skill('playwright', 'Playwright'),
  skill('review', 'Code Review', { tags: ['pull-request'] }),
  skill('docs', '<img src=x onerror=alert(1)>', { category: 'Documentation' }),
];

test('suggestions rank exact and prefix names first, match all terms, and stay bounded', () => {
  assert.deepEqual(findSuggestions(catalog, '  PLAYWRIGHT ').map(s => s.id), ['playwright', 'playwright-tests', 'extra-playwright']);
  assert.deepEqual(findSuggestions(catalog, 'playwright tests').map(s => s.id), ['playwright-tests']);
  assert.deepEqual(findSuggestions(catalog, 'pull-request example/skills').map(s => s.id), ['review']);
  assert.deepEqual(findSuggestions(catalog, 'documentation').map(s => s.id), ['docs']);
  assert.deepEqual(findSuggestions(catalog, 'missing-query'), []);
  assert.deepEqual(findSuggestions(catalog, ' p '), []);
  assert.equal(findSuggestions(Array.from({ length: 10 }, (_, i) => skill(`test-${i}`, `Test ${i}`)), 'test').length, 5);
});

function harness(fetch = async () => ({ ok: true, json: async () => catalog })) {
  const document = { activeElement: null, handlers: {}, addEventListener(type, handler) { this.handlers[type] = handler; } };
  class Element {
    constructor() { this.ownerDocument = document; this.children = []; this.attributes = {}; this.handlers = {}; this.hidden = false; this.value = ''; this.textContent = ''; }
    setAttribute(name, value) { this.attributes[name] = value; }
    getAttribute(name) { return this.attributes[name]; }
    removeAttribute(name) { delete this.attributes[name]; }
    append(...children) { for (const child of children) { this.children.push(child); child.parent = this; } }
    replaceChildren() { this.children = []; }
    contains(target) { return target === this || this.children.some(child => child.contains(target)); }
    addEventListener(type, handler, options) { this.handlers[type] = { handler, options }; }
    scrollIntoView() { this.scrolled = true; }
    async fire(type, properties = {}) {
      const event = { defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, ...properties };
      await this.handlers[type]?.handler(event);
      return event;
    }
  }
  document.createElement = () => new Element();
  const warnings = [];
  let requests = 0;
  document.defaultView = {
    location: { href: '' },
    fetch: async url => { requests++; assert.equal(url, '/demo/search-index.json'); return fetch(); },
    console: { warn: (...args) => warnings.push(args) },
  };
  const [root, input, popup, list, message, status, allResults] = Array.from({ length: 7 }, () => new Element());
  root.dataset = { indexUrl: '/demo/search-index.json', resultsUrl: '/demo/skills/' };
  list.id = 'suggestions';
  popup.hidden = true;
  root.append(input, popup, status);
  popup.append(message, list, allResults);
  root.querySelector = selector => ({
    input, '[data-suggestions]': popup, '[role="listbox"]': list,
    '[data-suggestion-message]': message, '[role="status"]': status, '[data-all-results]': allResults,
  })[selector];
  initHomeAutocomplete(root);
  document.activeElement = input;
  return {
    root, input, popup, list, message, status, allResults, document, warnings,
    get requests() { return requests; },
    async type(query) { input.value = query; await input.fire('input'); },
  };
}

test('autocomplete supports keyboard selection without taking over ordinary Enter or IME', async () => {
  const h = harness();
  await h.type('playwright');
  assert.equal(h.input.getAttribute('role'), 'combobox');
  assert.equal(h.input.getAttribute('aria-expanded'), 'true');
  assert.equal(h.input.handlers.keydown.options.capture, true);
  assert.equal(h.list.children[0].children[0].textContent, 'Playwright');
  assert.equal((await h.input.fire('keydown', { key: 'Enter' })).defaultPrevented, false);
  await h.input.fire('keydown', { key: 'ArrowDown' });
  assert.equal(h.input.getAttribute('aria-activedescendant'), 'suggestions-0');
  assert.equal(h.list.children[0].getAttribute('aria-selected'), 'true');
  assert.equal(h.list.children[0].scrolled, true);
  assert.equal((await h.input.fire('keydown', { key: 'Enter', isComposing: true })).defaultPrevented, false);
  assert.equal((await h.input.fire('keydown', { key: 'Enter', keyCode: 229 })).defaultPrevented, false);
  assert.equal(h.document.defaultView.location.href, '');
  assert.equal((await h.input.fire('keydown', { key: 'Enter' })).defaultPrevented, true);
  assert.equal(h.document.defaultView.location.href, '/demo/skills/playwright/');
  await h.input.fire('keydown', { key: 'ArrowUp' });
  assert.equal(h.input.getAttribute('aria-activedescendant'), 'suggestions-2');
  await h.input.fire('keydown', { key: 'Escape' });
  assert.equal(h.popup.hidden, true);
  assert.equal(h.input.value, 'playwright');
  assert.equal(h.input.getAttribute('aria-activedescendant'), undefined);
  await h.input.fire('keydown', { key: 'ArrowDown' });
  await h.input.fire('keydown', { key: 'Tab' });
  assert.equal(h.input.getAttribute('aria-activedescendant'), undefined);
  await h.root.fire('focusout', { relatedTarget: {} });
  assert.equal(h.popup.hidden, true);
});

test('native result links are safe, encoded, and keep pointer focus until click', async () => {
  const h = harness(async () => ({ ok: true, json: async () => [skill('c++/docs', '<img src=x onerror=alert(1)>')] }));
  await h.type('c++/docs');
  const option = h.list.children[0];
  assert.equal(option.href, '/demo/skills/c%2B%2B%2Fdocs/');
  assert.equal(option.children[0].textContent, '<img src=x onerror=alert(1)>');
  assert.equal(option.children[0].children.length, 0);
  assert.equal(option.tabIndex, -1);
  assert.equal((await option.fire('pointerdown', { button: 0 })).defaultPrevented, true);
  await h.type(' C++ & docs/测试 ');
  assert.equal(h.allResults.href, '/demo/skills/?q=C%2B%2B%20%26%20docs%2F%E6%B5%8B%E8%AF%95');
  assert.match(h.message.textContent, /No quick matches/);
  assert.equal(h.popup.hidden, false);
  h.document.handlers.pointerdown({ target: {} });
  assert.equal(h.popup.hidden, true);
  assert.equal(h.requests, 1);
});

test('one lazy request uses the latest query and never reopens a dismissed popup', async () => {
  let resolve;
  const pending = new Promise(done => { resolve = done; });
  const h = harness(() => pending);
  await h.type('p');
  assert.equal(h.requests, 0);
  const first = h.type('playwright');
  assert.match(h.status.textContent, /Loading/);
  const second = h.type('review');
  resolve({ ok: true, json: async () => catalog });
  await Promise.all([first, second]);
  assert.equal(h.requests, 1);
  assert.equal(h.list.children[0].children[0].textContent, 'Code Review');
  await h.type('');
  assert.equal(h.popup.hidden, true);

  let finish;
  const escaped = harness(() => new Promise(done => { finish = done; }));
  const loading = escaped.type('playwright');
  await escaped.input.fire('keydown', { key: 'Escape' });
  finish({ ok: true, json: async () => catalog });
  await loading;
  assert.equal(escaped.popup.hidden, true);
  assert.equal(escaped.input.getAttribute('aria-expanded'), 'false');
});

test('loading failures retain full search and composition does not fetch partial input', async () => {
  const h = harness(async () => ({ ok: false, status: 503 }));
  await h.input.fire('compositionstart');
  await h.type('测试');
  assert.equal(h.requests, 0);
  await h.input.fire('compositionend');
  // compositionend starts the async refresh; await the shared request through input.
  await h.input.fire('input');
  assert.equal(h.requests, 1);
  assert.equal(h.warnings.length, 1);
  assert.match(h.status.textContent, /Suggestions unavailable/);
  assert.ok(h.allResults.href.endsWith('?q=%E6%B5%8B%E8%AF%95'));
  assert.equal((await h.input.fire('keydown', { key: 'Enter' })).defaultPrevented, false);
});

test('built index contains every skill and excludes heavyweight skill content', () => {
  const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
  const source = read('../src/data/skills.json').skills;
  const index = read(`../${process.env.TEST_DIST || 'dist'}/search-index.json`);
  assert.deepEqual(index.map(s => [s.id, s.name]), source.map(s => [s.id, s.name]));
  for (const entry of index) {
    assert.deepEqual(Object.keys(entry).sort(), ['category', 'id', 'name', 'source', 'tags']);
  }
});

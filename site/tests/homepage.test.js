import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import config from '../astro.config.mjs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const skills = JSON.parse(read('../src/data/skills.json')).skills;
const html = read(`../${process.env.TEST_DIST || 'dist'}/index.html`);
const base = process.env.TEST_BASE_URL || config.base || '/';
const hero = html.match(/<section\b[^>]*aria-labelledby="hero-heading"[^>]*>([\s\S]*?)<\/section>/)?.[1];
const text = value => value.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
const decode = value => value.replace(/&(?:amp|lt|gt|quot|#39);/g, entity => ({
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'",
})[entity]);

test('homepage introduces Agent Skills with canonical catalog counts and category destinations', () => {
  assert.ok(hero);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal(text(hero.match(/<h1\b[^>]*>(.*?)<\/h1>/s)[1]), 'Agent Skills for GitHub Copilot.');
  const categories = new Map();
  for (const skill of skills) {
    const category = skill.category || 'general';
    categories.set(category, (categories.get(category) || 0) + 1);
  }
  for (const [metric, count] of [
    ['skills', skills.length],
    ['categories', categories.size],
    ['sources', new Set(skills.map(skill => skill.source?.repoName).filter(Boolean)).size],
  ]) {
    const item = hero.match(new RegExp(`<div[^>]*data-catalog-metric="${metric}" data-count="${count}"[^>]*>(.*?)</div>`, 's'))?.[1];
    assert.ok(item, `${metric}: canonical count`);
    assert.equal(text(item.match(/<dd\b[^>]*>(.*?)<\/dd>/s)[1]), String(count));
  }
  const categoryList = hero.match(/<ul\b[^>]*class="catalog-categories"[^>]*>(.*?)<\/ul>/s)?.[1];
  const links = [...categoryList.matchAll(/<a href="([^"]+)"[^>]*>(.*?)<\/a>/gs)];
  assert.equal(links.length, Math.min(4, categories.size));
  for (const [, href, content] of links) {
    assert.ok(href.startsWith(`${base}categories/`));
    const id = decodeURIComponent(href.slice(`${base}categories/`.length, -1));
    assert.ok(categories.has(id));
    assert.ok(text(content).includes(`${categories.get(id)} skills`));
  }
  for (const path of ['skills/', 'dashboard/', 'categories/']) {
    assert.ok(hero.includes(`href="${base}${path}"`), path);
  }
  assert.match(hero, /role="search" aria-label="Search the skills catalog"/);
  assert.match(hero, /<label for="hero-search"/);
  assert.match(hero, /type="search" id="hero-search"/);
  assert.match(hero, /id="hero-search-button"/);
  assert.doesNotMatch(hero, /hero-glow|title-accent/);
});

test('homepage retains featured skills, categories, and both installation methods', () => {
  assert.match(html, /Featured Skills/);
  assert.match(html, /Browse by Category/);
  for (const skill of skills.slice(0, 6)) {
    assert.ok(html.includes(`href="${base}skills/${encodeURIComponent(skill.id)}/"`));
  }
  assert.match(html, /id="install-heading"/);
  assert.match(html, /Copy marketplace command/);
  assert.match(html, /Copy skill install command/);
  assert.match(html, /chat\.plugins\.enabled/);
  assert.match(html, /https:\/\/vscode\.dev\/redirect\?url=/);
  assert.match(hero, /id="hero-copy-status"[^>]*role="status"[^>]*aria-live="polite"/);
  assert.match(html, /id="install-copy-status"[^>]*role="status"[^>]*aria-live="polite"/);
});

function interactiveHomepage({ clipboardFails = false } = {}) {
  const elements = new Map();
  const copied = [];
  const element = id => {
    if (!elements.has(id)) elements.set(id, {
      value: '', hidden: true, textContent: '', handlers: {},
      classList: { add() {}, remove() {} },
      addEventListener(event, callback) { this.handlers[event] = callback; },
    });
    return elements.get(id);
  };
  const window = { location: { href: '' } };
  const script = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)]
    .map(match => match[1]).find(script => script.includes("const heroSearch ="));
  assert.ok(script, 'rendered homepage interaction script');
  runInNewContext(script, {
    document: { getElementById: element, querySelectorAll: () => [] },
    window,
    navigator: { clipboard: { async writeText(command) {
      if (clipboardFails) throw new Error('Clipboard unavailable');
      copied.push(command);
    } } },
    setTimeout: () => {},
  });
  return { element, window, copied };
}

test('rendered search handles Enter, pointer search, empty input, encoding, and composition', () => {
  const { element, window } = interactiveHomepage();
  const input = element('hero-search');
  const button = element('hero-search-button');
  assert.equal(button.hidden, false);
  input.value = '  C++ & docs/测试  ';
  let prevented = false;
  input.handlers.keydown({ key: 'Enter', preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(window.location.href, `${base}skills/?q=${encodeURIComponent(input.value.trim())}`);
  input.value = '   ';
  button.handlers.click();
  assert.equal(window.location.href, `${base}skills/`);
  input.value = 'testing';
  input.handlers.keydown({ key: 'Enter', isComposing: true });
  assert.equal(window.location.href, `${base}skills/`);
  button.handlers.click();
  assert.equal(window.location.href, `${base}skills/?q=testing`);
});

test('rendered quick install copies exact visible commands and announces success or failure', async () => {
  const expected = decode(hero.match(/<pre\b[^>]*><code\b[^>]*>(.*?)<\/code><\/pre>/s)[1]);
  const success = interactiveHomepage();
  assert.equal(success.element('cli-copy-btn').hidden, false);
  await success.element('cli-copy-btn').handlers.click();
  assert.deepEqual(success.copied, [expected]);
  assert.match(success.element('hero-copy-status').textContent, /copied to clipboard/);
  const failure = interactiveHomepage({ clipboardFails: true });
  await failure.element('cli-copy-btn').handlers.click();
  assert.match(failure.element('hero-copy-status').textContent, /copy it manually/);
});

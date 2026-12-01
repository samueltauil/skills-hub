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

test('homepage introduces the catalog with canonical totals and discovery destinations', () => {
  assert.ok(hero);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal(text(hero.match(/<h1\b[^>]*>(.*?)<\/h1>/s)[1]), 'Find your next skill.');
  assert.match(hero, /Agent Skills for GitHub Copilot/);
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
    const item = hero.match(new RegExp(`<(?:span|a)[^>]*data-catalog-metric="${metric}" data-count="${count}"[^>]*>(.*?)</(?:span|a)>`, 's'))?.[1];
    assert.ok(item, `${metric}: canonical count`);
    assert.equal(text(item.match(/<strong\b[^>]*>(.*?)<\/strong>/s)[1]), count.toLocaleString('en-US'));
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
  assert.match(html, /id="install-copy-status"[^>]*role="status"[^>]*aria-live="polite"/);
});

function interactiveHomepage({ clipboardFails = false } = {}) {
  const elements = new Map();
  const copied = [];
  const element = id => {
    if (!elements.has(id)) elements.set(id, {
      value: '', hidden: true, textContent: '', handlers: {},
      addEventListener(event, callback) { this.handlers[event] = callback; },
    });
    return elements.get(id);
  };
  const window = { location: { href: '' } };
  const installButtons = [...html.matchAll(/<button\b[^>]*class="install-copy"[^>]*data-command="([^"]*)"[^>]*>/g)]
    .map(([, command], index) => Object.assign(element(`install-${index}`), { dataset: { command: decode(command) } }));
  const script = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)]
    .map(match => match[1]).find(script => script.includes("const heroSearch ="));
  assert.ok(script, 'rendered homepage interaction script');
  runInNewContext(script, {
    document: { getElementById: element, querySelectorAll: () => installButtons },
    window,
    navigator: { clipboard: { async writeText(command) {
      if (clipboardFails) throw new Error('Clipboard unavailable');
      copied.push(command);
    } } },
  });
  return { element, window, copied, installButtons };
}

test('rendered search handles Enter, form submission, empty input, encoding, and composition', () => {
  const { element, window } = interactiveHomepage();
  const input = element('hero-search');
  const form = element('hero-search-form');
  input.value = '  C++ & docs/测试  ';
  let prevented = false;
  input.handlers.keydown({ key: 'Enter', preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(window.location.href, `${base}skills/?q=${encodeURIComponent(input.value.trim())}`);
  input.value = '   ';
  form.handlers.submit({ preventDefault() {} });
  assert.equal(window.location.href, `${base}skills/`);
  input.value = 'testing';
  input.handlers.keydown({ key: 'Enter', isComposing: true, preventDefault() { assert.fail('Let the IME handle its confirmation'); } });
  assert.equal(window.location.href, `${base}skills/`);
  input.handlers.keydown({ key: 'Enter', defaultPrevented: true, preventDefault() { assert.fail('Autocomplete already handled this Enter'); } });
  assert.equal(window.location.href, `${base}skills/`);
  form.handlers.submit({ preventDefault() {} });
  assert.equal(window.location.href, `${base}skills/?q=testing`);
});

test('installation guide still copies commands and announces clipboard failures', async () => {
  const success = interactiveHomepage();
  assert.equal(success.installButtons.length, 2);
  for (const button of success.installButtons) {
    assert.equal(button.hidden, false);
    await button.handlers.click();
  }
  assert.deepEqual(success.copied, success.installButtons.map(button => button.dataset.command));
  assert.match(success.element('install-copy-status').textContent, /copied to clipboard/);
  const failure = interactiveHomepage({ clipboardFails: true });
  await failure.installButtons[0].handlers.click();
  assert.match(failure.element('install-copy-status').textContent, /copy it manually/);
});

test('panel-free hero provides a native search form and useful query destinations', () => {
  assert.doesNotMatch(hero, /<aside\b|home-skill-preview|data-preview-/);
  assert.doesNotMatch(html, /const skillPreview =/);
  const form = hero.match(/<form\b([^>]*id="hero-search-form"[^>]*)>(.*?)<\/form>/s);
  assert.ok(form);
  assert.ok(form[1].includes(`action="${base}skills/"`));
  assert.match(form[1], /method="get"/);
  const input = form[2].match(/<input\b[^>]*id="hero-search"[^>]*>/)[0];
  assert.match(input, /name="q"/);
  const label = text(form[2].match(/<label\b[^>]*>(.*?)<\/label>/s)[1]);
  assert.ok(input.includes(`aria-label="${label}"`), 'accessible name matches the visible label');
  const button = form[2].match(/<button\b[^>]*id="hero-search-button"[^>]*>/)[0];
  assert.match(button, /type="submit"/);
  assert.doesNotMatch(button, /\bhidden\b/, 'search is not dependent on script initialization');
  const suggestions = hero.match(/<nav\b[^>]*aria-label="Suggested searches"[^>]*>(.*?)<\/nav>/s)[1];
  const links = [...suggestions.matchAll(/<a href="([^"]+)"/g)];
  assert.ok(links.length > 0);
  for (const [, href] of links) {
    const url = new URL(decode(href), 'https://example.test');
    assert.equal(url.pathname, `${base}skills/`);
    const query = url.searchParams.get('q');
    assert.ok(query?.trim());
    const terms = query.toLowerCase().split(/\s+/);
    assert.ok(skills.some(skill => {
      const searchable = [skill.id, skill.name, skill.description, ...(skill.tags || [])].join(' ').toLowerCase();
      return terms.every(term => searchable.includes(term));
    }), `${query} has catalog matches`);
  }
});

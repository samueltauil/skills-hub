import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import config from '../astro.config.mjs';
import { getUsageExample } from '../src/data/usage-examples.js';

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
  assert.equal(text(hero.match(/<h1\b[^>]*>(.*?)<\/h1>/s)[1]), 'Skills for GitHub Copilot.');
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
  assert.match(hero, /id="home-preview-status"[^>]*role="status"[^>]*aria-live="polite"/);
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
    setTimeout: () => {},
  });
  return { element, window, copied, installButtons };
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

const previewPanels = [...hero.matchAll(/<article\b([^>]*data-preview-panel="([^"]+)"[^>]*)>(.*?)<\/article>/gs)];

test('skill previews use real source, curated requests, and working no-JS destinations', () => {
  assert.equal(previewPanels.length, 3);
  for (const [, attributes, id, panel] of previewPanels) {
    const skill = skills.find(skill => skill.id === id);
    assert.ok(skill, id);
    assert.equal(decode(text(panel.match(/<blockquote\b[^>]*>(.*?)<\/blockquote>/s)[1])), getUsageExample(skill).prompt);
    const source = panel.match(/<details\b[^>]*class="preview-source"[^>]*>(.*?)<\/details>/s)[1];
    const excerpt = decode(source.match(/<pre\b[^>]*><code\b[^>]*>(.*?)<\/code><\/pre>/s)[1]);
    assert.ok(excerpt.length > 50 && excerpt.length < 1200, 'bounded, substantive source excerpt');
    assert.ok(skill.files.find(file => file.path === 'SKILL.md').content.includes(excerpt), 'verbatim source excerpt');
    assert.ok(text(source).includes(`${skill.files.length} ${skill.files.length === 1 ? 'file' : 'files'}`));
    const commands = decode(panel.match(/<pre\b[^>]*data-preview-commands="[^"]+"[^>]*><code\b[^>]*>(.*?)<\/code><\/pre>/s)[1]);
    assert.equal(commands, `copilot plugin marketplace add samueltauil/skills-hub\ncopilot plugin install ${id}@skills-hub`);
    const copy = panel.match(/<button\b[^>]*data-preview-copy="[^"]+"[^>]*data-command="([^"]*)"[^>]*>/)[0];
    assert.ok(copy.includes(' hidden'));
    assert.equal(decode(copy.match(/data-command="([^"]*)"/)[1]), commands);
    assert.equal(/\bhidden\b/.test(attributes), id !== previewPanels[0][2]);
    assert.ok(hero.includes(`href="${base}skills/${encodeURIComponent(id)}/" data-preview-choice="${id}"`));
    assert.match(panel, /Illustrative example, not an executed result/);
    assert.match(panel, /role="status" aria-live="polite"/);
  }
});

function interactivePreview({ clipboardFails = false } = {}) {
  const makeElement = (dataset, hidden = false) => ({
    dataset, hidden, textContent: '', attributes: {}, handlers: {},
    setAttribute(name, value) { this.attributes[name] = value; },
    removeAttribute(name) { delete this.attributes[name]; },
    addEventListener(event, callback) { this.handlers[event] = callback; },
  });
  const choices = previewPanels.map(([, , id]) => makeElement({ previewChoice: id }));
  choices[0].setAttribute('aria-current', 'true');
  const panels = previewPanels.map(([, attributes, id]) => makeElement({ previewPanel: id }, /\bhidden\b/.test(attributes)));
  const feedback = previewPanels.map(([, , id]) => makeElement({ previewFeedback: id }));
  const buttons = previewPanels.map(([, , id, panel]) => makeElement({
    previewCopy: id,
    command: decode(panel.match(/data-command="([^"]*)"/)[1]),
  }, true));
  const status = makeElement({});
  const root = { querySelectorAll(selector) {
    return ({
      '[data-preview-choice]': choices,
      '[data-preview-panel]': panels,
      '[data-preview-feedback]': feedback,
      '[data-preview-copy]': buttons,
    })[selector];
  } };
  const copied = [];
  const script = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)]
    .map(match => match[1]).find(script => script.includes('const skillPreview ='));
  assert.ok(script, 'rendered preview interaction script');
  runInNewContext(script, {
    document: { getElementById: id => id === 'home-skill-preview' ? root : status },
    navigator: { clipboard: { async writeText(command) {
      if (clipboardFails) throw new Error('Clipboard unavailable');
      copied.push(command);
    } } },
  });
  return { choices, panels, feedback, buttons, status, copied };
}

test('preview selection keeps one panel visible, announces it, and respects modified links', () => {
  const { choices, panels, feedback, status } = interactivePreview();
  for (const index of [1, 2, 0]) {
    let prevented = false;
    feedback[0].textContent = 'Previous copy feedback';
    choices[index].handlers.click({ button: 0, preventDefault() { prevented = true; } });
    assert.equal(prevented, true);
    assert.deepEqual(panels.map(panel => panel.hidden), panels.map((_, i) => i !== index));
    assert.deepEqual(choices.map(choice => choice.attributes['aria-current']), choices.map((_, i) => i === index ? 'true' : undefined));
    assert.ok(status.textContent.includes(choices[index].dataset.previewChoice));
    assert.ok(feedback.every(item => item.textContent === ''));
  }
  for (const modifier of [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }]) {
    choices[1].handlers.click({ button: 0, ...modifier, preventDefault() { assert.fail('Leave native link behavior intact'); } });
    assert.equal(panels[0].hidden, false);
  }
});

test('each preview copies its own visible commands with local success and failure feedback', async () => {
  const success = interactivePreview();
  for (const [index, button] of success.buttons.entries()) {
    success.choices[index].handlers.click({ button: 0, preventDefault() {} });
    assert.equal(button.hidden, false);
    await button.handlers.click();
    assert.equal(success.copied[index], button.dataset.command);
    assert.match(success.feedback[index].textContent, /copied to clipboard/);
    assert.ok(success.feedback.every((item, i) => i === index || item.textContent === ''));
  }
  const failure = interactivePreview({ clipboardFails: true });
  await failure.buttons[0].handlers.click();
  assert.deepEqual(failure.copied, []);
  assert.match(failure.feedback[0].textContent, /copy them manually/);
});

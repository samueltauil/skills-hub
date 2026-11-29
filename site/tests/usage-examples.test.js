import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { getUsageExample } from '../src/data/usage-examples.js';

const { skills } = JSON.parse(readFileSync(new URL('../src/data/skills.json', import.meta.url), 'utf8'));
const decode = text => text.replace(/&(?:amp|lt|gt|quot|#39|#x27);/g, entity => ({
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&#x27;': "'",
})[entity]);
const page = id => readFileSync(new URL(`../dist/skills/${id}/index.html`, import.meta.url), 'utf8');

test('every built skill page has its exact scenario, selectable prompt, stable anchor, and copy feedback', () => {
  for (const skill of skills) {
    const html = page(skill.id);
    const example = getUsageExample(skill);
    assert.equal([...html.matchAll(/id="usage-example"/g)].length, 1, skill.id);
    const section = html.match(/<section\b[^>]*id="usage-example"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(section, skill.id);
    const scenario = section.match(/<p\b[^>]*class="usage-scenario"[^>]*>([\s\S]*?)<\/p>/)?.[1];
    const prompt = section.match(/<p\b[^>]*id="usage-prompt"[^>]*>([\s\S]*?)<\/p>/)?.[1];
    assert.equal(decode(scenario), example.scenario, skill.id);
    assert.equal(decode(prompt), example.prompt, skill.id);
    assert.match(section, /href="#usage-example"/, skill.id);
    assert.match(section, /id="usage-prompt"[^>]*tabindex="0"/, skill.id);
    assert.match(section, /type="button"[^>]*data-copy-usage/, skill.id);
    assert.match(section, /role="status"[^>]*aria-live="polite"[^>]*aria-atomic="true"/, skill.id);
    assert.match(section, /not an executed example or a guarantee/, skill.id);
    assert.doesNotMatch(section, /<script\b/i, skill.id);
    assert.match(html, /data-review-status=/, `${skill.id}: existing security review`);
    assert.match(html, /id="cli-install-copy"/, `${skill.id}: existing install UX`);
    assert.match(html, /class="copy-file-btn"/, `${skill.id}: existing file UX`);
  }
});

test('rendered restricted examples and source angle brackets remain readable, not executable markup', () => {
  assert.match(page('azure-prepare'), /explicitly want to deploy this web app with Azure Developer CLI \(azd\)/);
  assert.match(page('acquire-codebase-knowledge'), /Onboard me to this repository/);
  const html = page('gke-workload-scaling-troubleshooting');
  const prompt = html.match(/<p\b[^>]*id="usage-prompt"[^>]*>([\s\S]*?)<\/p>/)?.[1];
  assert.ok(prompt.includes('&lt;unknown&gt;'));
  assert.doesNotMatch(prompt, /<unknown>/);
});

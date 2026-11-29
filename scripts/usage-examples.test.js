import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { getUsageExample } from '../site/src/data/usage-examples.js';
import { usageExampleOverrides } from '../site/src/data/usage-example-overrides.js';
import { copyUsagePrompt } from '../site/src/components/usage-example-copy.js';

const catalog = JSON.parse(readFileSync(new URL('../site/src/data/skills.json', import.meta.url), 'utf8'));
const skills = catalog.skills;
const byId = new Map(skills.map(skill => [skill.id, skill]));
const generic = new Set('this that with from into using help have your their these those about before after should would could needs need user users skill skills project existing provided provide appropriate relevant check review explain supported current workflow example scenario first changes requirements available identify specified specify'.split(' '));
const terms = text => new Set((text.toLowerCase().match(/[a-z][a-z0-9]{3,}/g) || []).filter(term => !generic.has(term)));
const digest = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');

test('all catalog entries receive deterministic, distinct, source-grounded examples without source mutation', () => {
  assert.equal(skills.length, catalog.totalSkills);
  assert.deepEqual(Object.keys(usageExampleOverrides).sort(), skills.map(skill => skill.id).sort());
  const before = digest(skills);
  const prompts = new Set();
  for (const skill of skills) {
    const example = getUsageExample(skill);
    assert.equal(example.origin, 'curated', skill.id);
    assert.deepEqual(getUsageExample(skill), example, skill.id);
    assert.ok(example.scenario.length >= 30 && example.scenario.length <= 900, `${skill.id}: scenario`);
    assert.ok(example.prompt.length >= 40 && example.prompt.length <= 1600, `${skill.id}: prompt length`);
    assert.ok(!prompts.has(example.prompt), `${skill.id}: duplicate prompt`);
    prompts.add(example.prompt);
    assert.doesNotMatch(example.prompt, /(?:Use this skill|skill converted from|DO NOT INVOKE:|ALWAYS USE:|MUST USE:|Help me with the following task)/i, skill.id);
    assert.doesNotMatch(example.prompt, /\b(?:guaranteed activation|guaranteed success|will always trigger)\b/i, skill.id);
    assert.equal((example.prompt.match(/\(/g) || []).length, (example.prompt.match(/\)/g) || []).length, `${skill.id}: clipped parentheses`);
    const source = terms(`${skill.description}\n${skill.files.find(file => file.path === 'SKILL.md')?.content || ''}`);
    const overlap = [...terms(example.prompt)].filter(term => source.has(term));
    assert.ok(overlap.length >= 2, `${skill.id}: insufficient grounding (${overlap.join(', ')})`);
  }
  assert.equal(digest(skills), before, 'upstream metadata and file contents must not change');
  for (const id of Object.keys(usageExampleOverrides)) assert.ok(byId.has(id), `remove or update orphan annotation: ${id}`);
});

test('curated narrow triggers retain their prerequisites and exclusions', () => {
  const prompt = id => getUsageExample(byId.get(id)).prompt;
  assert.match(prompt('azure-prepare'), /explicitly.*Azure Developer CLI \(azd\)/);
  assert.match(prompt('azure-deploy'), /\.azure\/deployment-plan\.md/);
  assert.match(prompt('azure-deploy'), /azure-validate/);
  assert.match(prompt('acquire-codebase-knowledge'), /Onboard me.*repository/);
  assert.match(prompt('agent-architecture'), /architecture-only; do not implement/);
  assert.match(prompt('aws-resource-query'), /strictly read-only/);
  assert.match(prompt('flowstudio-power-automate-monitoring'), /Pro\+.*tenant-wide/);
  assert.match(prompt('coverage-analysis'), /supplied \.NET Cobertura/);
  assert.match(prompt('generate-testability-wrappers'), /no existing interface/);
  assert.match(prompt('migrate-static-to-wrapper'), /already registered/);
  assert.match(prompt('testability-obstacle'), /C# source and a \.csproj/);
  assert.match(prompt('directory-build-organization'), /two projects/);
  assert.match(prompt('find-repeated-work-within-one-build'), /single MSBuild invocation/);
  assert.match(prompt('filter-syntax'), /run-tests.*already-identified/);
  assert.match(prompt('code-testing-agent'), /explicitly invoke.*redirect to code-testing/);
  assert.match(prompt('google-cloud-solution-agentic-ai-data-science-workflow'), /deprecated.*replacement/);
  assert.match(prompt('yeet'), /Stage.*commit.*push.*pull request/);
  assert.match(prompt('stripe-pay'), /do not send funds/);
});

test('missing and unknown IDs fail explicitly instead of inventing examples from descriptions', () => {
  for (const skill of [null, {}, { id: '' }, { id: 42 }]) {
    assert.throws(() => getUsageExample(skill), /require a skill id/);
  }
  for (const id of ['new-example', 'constructor', '__proto__', 'toString']) {
    assert.throws(() => getUsageExample({
      id,
      description: 'Configure Aurora database replicas for a new region.',
    }), /Add a curated usage example/);
  }
  const skill = byId.get('azure-prepare');
  assert.deepEqual(getUsageExample({ id: skill.id }), getUsageExample(skill));
});

test('examples are returned by value and do not mutate curated annotations', () => {
  const skill = byId.get('azure-prepare');
  const original = getUsageExample(skill);
  getUsageExample(skill).prompt = 'modified';
  assert.deepEqual(getUsageExample(skill), original);
});

test('copy writes exact plain text and reports accessible success', async () => {
  const button = { disabled: false };
  const status = { textContent: 'Previous message' };
  const text = 'Keep <unknown> & "quoted" values.\nDo not execute this text.';
  let written;
  await copyUsagePrompt(button, { textContent: text }, status, {
    async writeText(value) { assert.equal(button.disabled, true); written = value; },
  });
  assert.equal(written, text);
  assert.equal(status.textContent, 'Prompt copied.');
  assert.equal(button.disabled, false);
});

test('denied or missing clipboard access offers manual copying and allows retry', async () => {
  for (const clipboard of [null, {}, { async writeText() { throw new Error('Permission denied'); } }]) {
    const button = { disabled: false };
    const status = { textContent: '' };
    await copyUsagePrompt(button, { textContent: 'Example' }, status, clipboard);
    assert.match(status.textContent, /Could not copy.*manually/);
    assert.equal(button.disabled, false);
    await copyUsagePrompt(button, { textContent: 'Example' }, status, { async writeText() {} });
    assert.equal(status.textContent, 'Prompt copied.');
  }
});

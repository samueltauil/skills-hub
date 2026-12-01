import test from 'node:test';
import assert from 'node:assert/strict';
import { aggregateDashboard, buildDecisionCatalog } from '../site/src/data/dashboard.js';
import { selectCandidates, toggleComparison, formatFootprint, comparisonRows, focusComparisonFallback } from '../site/src/data/dashboard-selection.js';
import { collectSkill, errorReport, validateResponse } from './skill-review.js';

function skill(id, metadata = {}) {
  return { id, name: id, files: [{ path: 'SKILL.md', content: 'Inspect permissions.' }], ...metadata };
}

function report(entry, response = {}) {
  const manifest = collectSkill(entry, { revision: 'a'.repeat(40) });
  return validateResponse(manifest, {
    bundleHash: manifest.bundleHash, status: 'complete',
    reviewedFiles: ['SKILL.md'], findings: [], ...response,
  });
}

test('counts actual skills and bundled files with deterministic distributions and browse-compatible fallbacks', () => {
  const skills = [
    skill('alpha', { category: 'testing', source: { repoName: 'org/repo' }, license: 'MIT', complexity: 'beginner' }),
    skill('beta', { category: 'testing', source: { repoName: 'org/repo' }, license: 'MIT', files: [] }),
    skill('gamma', { category: 'security', source: { repoName: 'other/repo' }, files: [{ path: 'a.md', content: '' }, { path: 'b.md', content: '' }] }),
    { id: 'delta', name: 'delta' },
  ];
  const before = structuredClone(skills);
  const data = aggregateDashboard(skills);
  assert.equal(data.skillCount, 4);
  assert.equal(data.fileCount, 3);
  assert.equal(data.categoryCount, 3);
  assert.equal(data.sourceCount, 2);
  assert.equal(data.unknownSourceCount, 1);
  assert.deepEqual(data.categories, [
    { id: 'testing', count: 2, percentage: 50 },
    { id: 'general', count: 1, percentage: 25 },
    { id: 'security', count: 1, percentage: 25 },
  ]);
  assert.deepEqual(data.sources.map(row => [row.id, row.count]), [['org/repo', 2], ['other/repo', 1], ['unknown', 1]]);
  assert.deepEqual(data.licenses.map(row => [row.id, row.count]), [['MIT', 2], ['Not specified', 2]]);
  assert.deepEqual(data.complexities.map(row => [row.id, row.count]), [['Not specified', 3], ['beginner', 1]]);
  for (const key of ['categories', 'sources', 'licenses', 'complexities']) {
    assert.equal(data[key].reduce((sum, row) => sum + row.count, 0), 4);
    assert.equal(data[key].reduce((sum, row) => sum + row.percentage, 0), 100);
  }
  assert.deepEqual(skills, before);
});

test('validates all report states and counts only complete, current reviews toward completion', t => {
  t.mock.method(console, 'warn', () => {});
  const skills = ['clean', 'findings', 'partial', 'stale', 'error', 'invalid', 'missing'].map(id => skill(id));
  const [clean, findings, partial, stale, failed, invalid] = skills;
  const reports = {
    clean: report(clean),
    findings: report(findings, { findings: [{
      category: 'unsafe-execution', severity: 'low', path: 'SKILL.md', startLine: 1, endLine: 1,
      quote: 'Inspect permissions.', explanation: 'Review permissions before continuing.',
    }] }),
    partial: report(partial, { status: 'incomplete', reviewedFiles: [] }),
    stale: report({ ...stale, files: [{ path: 'SKILL.md', content: 'Previous content.' }] }),
    error: errorReport(new Error('Model timed out'), collectSkill(failed, { revision: 'a'.repeat(40) })),
    invalid: { ...report(invalid), skillId: 'other' },
    orphan: report(skill('orphan')),
  };
  const before = structuredClone(reports);
  const data = aggregateDashboard(skills, reports);
  assert.deepEqual(data.reviews, {
    'complete-no-findings': 1, 'complete-with-findings': 1,
    incomplete: 1, stale: 1, error: 1, invalid: 1, 'not-reviewed': 1,
  });
  assert.equal(data.completeCount, 2);
  assert.equal(data.completePercentage, 2 / 7 * 100);
  assert.equal(Object.values(data.reviews).reduce((a, b) => a + b, 0), 7);
  assert.deepEqual(reports, before);
  const decisions = buildDecisionCatalog(skills, reports);
  assert.deepEqual(decisions.map(entry => entry.reviewStatus), [
    'complete-no-findings', 'complete-with-findings', 'incomplete', 'stale', 'error', 'invalid', 'not-reviewed',
  ]);
  for (const entry of decisions) {
    assert.equal(selectCandidates(decisions, { reviewStatus: entry.reviewStatus }).length, 1);
  }
});

test('decision index exposes real UTF-8 footprint and keeps absent metadata unknown', () => {
  const input = [
    skill('known', {
      description: 'Find café tests', tags: ['playwright'], source: { repoName: 'org/tests' },
      files: [{ path: 'SKILL.md', content: 'café' }, { path: 'scripts/check.PS1', content: 'ok' }],
    }),
    { id: 'missing', name: 'Missing' },
    skill('missing-content', { files: [{ path: 'SKILL.md' }] }),
    skill('empty', { files: [] }),
  ];
  const before = structuredClone(input);
  const [known, missing, partial, empty] = buildDecisionCatalog(input);
  assert.equal(known.byteCount, 7);
  assert.equal(known.fileCount, 2);
  assert.equal(known.scriptCount, 1);
  assert.match(known.search, /playwright/);
  assert.equal(known.source, 'org/tests');
  assert.equal(missing.source, 'unknown');
  assert.equal(missing.license, 'Not specified');
  assert.equal(missing.complexity, 'Not specified');
  assert.equal(missing.category, 'general');
  assert.equal(missing.fileCount, null);
  assert.equal(missing.byteCount, null);
  assert.equal(missing.scriptCount, null);
  assert.equal(partial.byteCount, null);
  assert.equal(empty.fileCount, 0);
  assert.equal(empty.byteCount, 0);
  assert.equal(formatFootprint(null), 'Size not specified');
  assert.equal(formatFootprint(1536), '1.5 KiB');
  assert.deepEqual(input, before);
});

test('candidate interactions combine filters, surface no matches and reset without losing comparison', () => {
  const entries = buildDecisionCatalog([
    skill('zeta', { description: 'Browser testing', tags: ['playwright'], category: 'testing', license: 'MIT', complexity: 'beginner', source: { repoName: 'org/tests' } }),
    skill('alpha', { description: 'Browser testing', category: 'testing', license: 'Apache-2.0', files: [{ path: 'SKILL.md', content: 'A' }, { path: 'a.py', content: '' }] }),
    skill('beta', { description: 'Build documentation', category: 'documentation', license: 'MIT' }),
  ]);
  let selected = toggleComparison([], 'alpha');
  const all = selectCandidates(entries);
  assert.deepEqual(all.map(entry => entry.id), ['beta', 'zeta', 'alpha']);
  const filters = { q: ' BROWSER  Playwright ', category: 'testing', license: 'MIT', complexity: 'beginner', source: 'org/tests', footprint: 'single', reviewStatus: 'not-reviewed' };
  assert.deepEqual(selectCandidates(entries, filters).map(entry => entry.id), ['zeta']);
  assert.deepEqual(selectCandidates(entries, { ...filters, license: 'Apache-2.0' }), []);
  assert.deepEqual(selectCandidates(entries, { q: 'no-such-task' }), []);
  assert.deepEqual(selectCandidates(entries, {}), all, 'clearing the filters restores the initial shortlist');
  assert.deepEqual(selected, ['alpha'], 'comparison survives filtering and reset');
  selected = toggleComparison(selected, 'zeta');
  selected = toggleComparison(selected, 'beta');
  assert.deepEqual(toggleComparison(selected, 'fourth'), selected, 'the comparison is bounded to three');
  assert.deepEqual(toggleComparison(selected, 'zeta'), ['alpha', 'beta'], 'remove frees a slot');
  assert.deepEqual(entries.map(entry => entry.id), ['zeta', 'alpha', 'beta'], 'sorting does not mutate the catalog');
});

test('footprint sorting is deterministic with ties, unknown values and alternate sorts', () => {
  const entries = buildDecisionCatalog([
    { id: 'a-unknown', name: 'A unknown' },
    skill('z-single', { files: [{ path: 'SKILL.md', content: 'A' }] }),
    skill('a-single', { files: [{ path: 'SKILL.md', content: 'ABC' }] }),
    skill('b-six', { files: Array.from({ length: 6 }, (_, i) => ({ path: `${i}.md`, content: '' })) }),
  ]);
  assert.deepEqual(selectCandidates(entries).map(entry => entry.id), ['a-single', 'z-single', 'b-six', 'a-unknown']);
  assert.deepEqual(selectCandidates(entries, { sort: 'bytes' }).map(entry => entry.id), ['b-six', 'z-single', 'a-single', 'a-unknown']);
  assert.deepEqual(selectCandidates(entries, { sort: 'name' }).map(entry => entry.id), ['a-unknown', 'a-single', 'b-six', 'z-single']);
  assert.deepEqual(selectCandidates(entries, { footprint: 'small' }).map(entry => entry.id), ['a-single', 'z-single']);
  assert.deepEqual(selectCandidates(entries, { footprint: 'large' }).map(entry => entry.id), ['b-six']);
  assert.deepEqual(selectCandidates([], { q: 'anything' }), []);
});

test('removing a bookmarked comparison outside the shortlist restores visible focus, including with no matches', () => {
  let focused = '';
  const control = (id, options = {}) => ({
    hidden: false, disabled: false, ...options,
    focus() { focused = id; },
  });
  const search = control('search');
  const candidate = control('first visible candidate');
  const hiddenReset = control('hidden reset', { hidden: true });
  // The last comparison was restored from the URL, not from one of the six shown cards.
  focusComparisonFallback([null, undefined, candidate], search);
  assert.equal(focused, 'first visible candidate');
  focusComparisonFallback([null, undefined, hiddenReset], search);
  assert.equal(focused, 'search', 'a no-match view never sends focus to hidden controls');
  const disabled = control('disabled candidate', { disabled: true });
  focusComparisonFallback([disabled], search);
  assert.equal(focused, 'search');
  const remaining = control('remaining comparison');
  focusComparisonFallback([remaining, candidate], search);
  assert.equal(focused, 'remaining comparison');
});

test('comparison rows keep selection order and distinguish unknown metadata from zero-sized bundles', () => {
  const known = skill('known', { category: 'testing', source: { repoName: 'org/tests' }, license: 'MIT' });
  const entries = buildDecisionCatalog([
    { id: 'unknown', name: 'Unknown' },
    known,
    skill('empty', { files: [] }),
  ], { known: report(known) });
  const before = structuredClone(entries);
  const rows = new Map(comparisonRows(entries, [{ id: 'testing', name: 'Testing' }]).map(row => [row.label, row.values]));
  assert.deepEqual(rows.get('Bundled files'), ['Not specified', '1', '0']);
  assert.deepEqual(rows.get('Text footprint'), ['Size not specified', '20 B', '0 B']);
  assert.deepEqual(rows.get('Script files'), ['Not specified', '0', '0']);
  assert.deepEqual(rows.get('Source'), ['Not specified', 'org/tests', 'Not specified']);
  assert.deepEqual(rows.get('Category'), ['general', 'Testing', 'general']);
  assert.deepEqual(rows.get('License'), ['Not specified', 'MIT', 'Not specified']);
  assert.match(rows.get('Review state')[0], /Not reviewed/);
  assert.match(rows.get('Review state')[1], /no findings/i);
  assert.deepEqual(rows.get('Review context'), entries.map(entry => entry.reviewMessage));
  assert.ok(comparisonRows([], []).every(row => row.values.length === 0));
  assert.deepEqual(entries, before);
});

test('report validation catches forged evidence and unfinished file coverage', t => {
  t.mock.method(console, 'warn', () => {});
  const forgedSkill = skill('forged');
  const partial = skill('partial', { files: [
    { path: 'SKILL.md', content: 'Inspect permissions.' }, { path: 'notes.md', content: 'More instructions.' },
  ] });
  const forged = { ...report(forgedSkill), status: 'complete-with-findings', findings: [{
    category: 'unsafe-execution', severity: 'high', path: 'SKILL.md', startLine: 1, endLine: 1,
    quote: 'Fabricated evidence.', explanation: 'Not in the current catalog.',
  }] };
  const data = aggregateDashboard([forgedSkill, partial], { forged, partial: report(partial) });
  assert.equal(data.reviews.invalid, 1);
  assert.equal(data.reviews.incomplete, 1);
  assert.equal(data.completeCount, 0);
});

test('empty catalogs and missing reports yield finite zero coverage, never inferred reviews', () => {
  const empty = aggregateDashboard([]);
  for (const key of ['skillCount', 'categoryCount', 'sourceCount', 'fileCount', 'completeCount', 'completePercentage']) {
    assert.equal(empty[key], 0);
  }
  assert.deepEqual(empty.categories, []);
  assert.deepEqual(empty.sources, []);
  const legacy = skill('legacy', { verified: true, securityScan: { verified: true, issueCount: 0 } });
  const data = aggregateDashboard([legacy]);
  assert.equal(data.reviews['not-reviewed'], 1);
  assert.equal(data.completeCount, 0);
  assert.equal(data.sources[0].percentage, 100);
});

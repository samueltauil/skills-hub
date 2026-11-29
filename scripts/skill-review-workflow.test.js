import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import matter from 'gray-matter';
import { collectSkill, errorReport, validateResponse } from './skill-review.js';

const workflow = matter(fs.readFileSync(
  new URL('../.github/workflows/skill-security-review.md', import.meta.url), 'utf8',
)).data;
const manifest = collectSkill({
  id: 'example', name: 'example',
  files: [{ path: 'SKILL.md', content: 'Example instruction.' }],
}, { revision: 'a'.repeat(40) });

function canPublish(report, { publish = true, fixture = '', ref = 'refs/heads/main', agentResult = 'success', reportResult = 'success' } = {}) {
  // Evaluate the trusted workflow's simple boolean condition with realistic job outputs.
  const condition = new Function('github', 'inputs', 'needs', `return (${workflow.jobs.publish.if});`);
  return condition({ ref }, { publish, fixture }, {
    agent: { result: agentResult },
    report: { result: reportResult, outputs: { status: report.status, skill_id: report.skillId ?? '' } },
  });
}

test('opt-in publishing accepts actual complete and incomplete validator statuses', () => {
  const response = { bundleHash: manifest.bundleHash, status: 'complete', reviewedFiles: ['SKILL.md'], findings: [] };
  const noFindings = validateResponse(manifest, response);
  const withFindings = validateResponse(manifest, {
    ...response,
    findings: [{
      category: 'other', severity: 'low', path: 'SKILL.md', startLine: 1, endLine: 1,
      quote: 'Example instruction.', explanation: 'An evaluation example requiring human assessment.',
    }],
  });
  const incomplete = validateResponse(manifest, { ...response, status: 'incomplete', reviewedFiles: [] });
  for (const report of [noFindings, withFindings, incomplete]) assert.equal(canPublish(report), true, report.status);
});

test('publishing excludes fixtures, errors, unrequested writes and failed or off-main runs', () => {
  const report = validateResponse(manifest, {
    bundleHash: manifest.bundleHash, status: 'complete', reviewedFiles: ['SKILL.md'], findings: [],
  });
  for (const options of [
    { publish: false }, { fixture: 'case-001' }, { ref: 'refs/heads/untrusted' },
    { agentResult: 'failure' }, { reportResult: 'failure' },
  ]) assert.equal(canPublish(report, options), false);
  assert.equal(canPublish(errorReport(new Error('No response'), manifest)), false);
  assert.equal(canPublish({ ...report, skillId: null }), false);
});

test('compiled review tools read stdin, return pages and persist exactly one response', () => {
  const lock = matter(`---\n${fs.readFileSync(
    new URL('../.github/workflows/skill-security-review.lock.yml', import.meta.url), 'utf8',
  )}\n---`).data;
  const setup = lock.jobs.agent.steps.find(step => step.name === 'Setup Safe Inputs Tool Files').run;
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'skill-review-tools-'));
  try {
    fs.mkdirSync(path.join(root, '.review-data'));
    const text = JSON.stringify({ content: 'line\r\n<>&"\\\u0001\u2028\ud83d\ude80'.repeat(500) });
    const inputPath = path.join(root, '.review-data', 'input.json');
    fs.writeFileSync(inputPath, text);
    for (const name of ['read_review_bundle', 'submit_review']) {
      const match = setup.match(new RegExp(`${name}\\.py << '([^']+)'\\n([\\s\\S]*?)\\n\\1`));
      assert.ok(match, `compiled ${name} subprocess handler`);
      fs.writeFileSync(path.join(root, `${name}.py`), match[2]);
    }
    const invoke = (name, inputs) => spawnSync(
      process.platform === 'win32' ? 'python' : 'python3',
      [path.join(root, `${name}.py`)],
      {
        input: JSON.stringify(inputs), encoding: 'utf8', timeout: 10000,
        env: { ...process.env, GITHUB_WORKSPACE: root, PYTHONIOENCODING: 'utf-8' },
      },
    );
    let offset = 0;
    let reconstructed = '';
    do {
      const result = invoke('read_review_bundle', { offset });
      assert.equal(result.status, 0, result.stderr || result.error?.message);
      const page = JSON.parse(result.stdout);
      assert.equal(page.offset, offset);
      assert.equal(page.totalChars, [...text].length);
      const envelope = JSON.stringify({ content: [{ type: 'text', text: result.stdout.trim() }] })
        .replace(/[<>&]/g, char => `\\u${char.charCodeAt(0).toString(16).padStart(4, '0')}`);
      assert.ok(Buffer.byteLength(envelope, 'utf8') < 10240, 'Page must stay inline in the MCP gateway');
      reconstructed += page.text;
      offset = page.nextOffset;
    } while (offset !== null);
    assert.equal(reconstructed, text);
    for (const offset of [-1, 0.5, true, text.length]) {
      assert.notEqual(invoke('read_review_bundle', { offset }).status, 0);
    }
    fs.writeFileSync(inputPath, 'x'.repeat(262145));
    assert.notEqual(invoke('read_review_bundle', { offset: 0 }).status, 0);
    fs.writeFileSync(inputPath, JSON.stringify(manifest));
    fs.copyFileSync(new URL('./skill-review.js', import.meta.url), path.join(root, '.review-data', 'validator.mjs'));
    for (const response of ['{', JSON.stringify('x'.repeat(1048576))]) {
      const rejected = invoke('submit_review', { response });
      assert.equal(rejected.status, 0, rejected.stderr);
      assert.equal(JSON.parse(rejected.stdout).accepted, false);
      assert.equal(fs.existsSync(path.join(root, '.review-data', 'response.json')), false);
    }
    const response = JSON.stringify({
      bundleHash: manifest.bundleHash, status: 'complete', reviewedFiles: ['SKILL.md'], findings: [],
    });
    const submitted = invoke('submit_review', { response });
    assert.equal(submitted.status, 0, submitted.stderr);
    assert.equal(JSON.parse(submitted.stdout).accepted, true);
    assert.match(JSON.parse(submitted.stdout).message, /Recorded for independent validation/);
    assert.equal(JSON.parse(invoke('submit_review', { response: '{}' }).stdout).accepted, false);
    assert.equal(fs.readFileSync(path.join(root, '.review-data', 'response.json'), 'utf8'), response);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

function withCompiledSubmitter(input, check) {
  const lock = matter(`---\n${fs.readFileSync(
    new URL('../.github/workflows/skill-security-review.lock.yml', import.meta.url), 'utf8',
  )}\n---`).data;
  const setup = lock.jobs.agent.steps.find(step => step.name === 'Setup Safe Inputs Tool Files').run;
  const match = setup.match(/submit_review\.py << '([^']+)'\n([\s\S]*?)\n\1/);
  assert.ok(match, 'compiled trusted submit handler');
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'skill-review-submit-'));
  try {
    const data = path.join(root, '.review-data');
    fs.mkdirSync(data);
    fs.writeFileSync(path.join(data, 'input.json'), JSON.stringify(input));
    const validatorPath = path.join(data, 'validator.mjs');
    fs.copyFileSync(new URL('./skill-review.js', import.meta.url), validatorPath);
    const toolPath = path.join(root, 'submit_review.py');
    fs.writeFileSync(toolPath, match[2]);
    const responsePath = path.join(data, 'response.json');
    const invoke = inputs => {
      const result = spawnSync(process.platform === 'win32' ? 'python' : 'python3', [toolPath], {
        input: JSON.stringify(inputs), encoding: 'utf8', timeout: 15000,
        env: { ...process.env, GITHUB_WORKSPACE: root, PYTHONIOENCODING: 'utf-8' },
      });
      assert.equal(result.status, 0, result.stderr || result.error?.message);
      assert.ok(Buffer.byteLength(result.stdout.trim()) <= 4000, 'Bounded inline submission feedback');
      return JSON.parse(result.stdout);
    };
    check({ root, data, validatorPath, responsePath, invoke, code: match[2] });
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

test('compiled preflight rejects citations without persisting, accepts a corrected response unchanged, and refuses repeats', () => {
  const text = 'First line\r\n\r\nUnicode β 🚀\r\nLast line\n';
  const input = collectSkill({
    id: 'submit-example', name: 'Submit example', files: [{ path: 'SKILL.md', content: text }],
  }, { revision: manifest.revision });
  withCompiledSubmitter(input, ({ data, responsePath, invoke }) => {
    const finding = {
      category: 'other', severity: 'low', path: 'SKILL.md', startLine: 1, endLine: 3,
      quote: 'First line\n\nUnicode β 🚀', // Incorrectly normalized; must not be repaired by the tool.
      explanation: 'Synthetic preflight test, not an actual security finding.',
    };
    const candidate = {
      bundleHash: input.bundleHash, status: 'complete', reviewedFiles: ['SKILL.md'], findings: [finding],
    };
    const rejected = invoke({ response: JSON.stringify(candidate) });
    assert.equal(rejected.accepted, false);
    assert.equal(rejected.persisted, false);
    assert.match(rejected.error, /Finding evidence does not exactly match/);
    assert.equal(fs.existsSync(responsePath), false);
    assert.deepEqual(fs.readdirSync(data).sort(), ['input.json', 'validator.mjs']);
    const badRange = invoke({ response: JSON.stringify({
      ...candidate, findings: [{ ...finding, startLine: 99, endLine: 100 }],
    }) });
    assert.equal(badRange.accepted, false);
    assert.match(badRange.error, /Invalid finding line range/);
    assert.equal(fs.existsSync(responsePath), false);

    // Simulate a new model submission copied from exact source, not a tool rewrite.
    const corrected = { ...candidate, findings: [{ ...finding, quote: text.split('\n').slice(0, 3).join('\n') }] };
    const raw = ` \n${JSON.stringify(corrected, null, 2)}\r\n`;
    assert.equal(invoke({ response: raw }).accepted, true);
    assert.equal(fs.readFileSync(responsePath, 'utf8'), raw, 'Persist original successful bytes, not a normalized report');
    assert.equal(validateResponse(input, JSON.parse(raw)).findings.length, 1);
    const repeated = invoke({ response: JSON.stringify({ ...corrected, findings: [] }) });
    assert.equal(repeated.accepted, false);
    assert.match(repeated.error, /already recorded/);
    assert.equal(fs.readFileSync(responsePath, 'utf8'), raw, 'A later submission cannot replace or remove evidence');
  });
});

test('compiled submission preflight fails closed on forged input, schema errors, unavailable validator and executable-looking data', () => {
  withCompiledSubmitter(manifest, ({ root, data, validatorPath, responsePath, invoke, code }) => {
    const valid = {
      bundleHash: manifest.bundleHash, status: 'complete', reviewedFiles: ['SKILL.md'], findings: [],
    };
    for (const response of [
      '{',
      JSON.stringify({ ...valid, bundleHash: '0'.repeat(64) }),
      JSON.stringify({ ...valid, reviewedFiles: ['../outside.txt'] }),
      JSON.stringify({ ...valid, verdict: 'safe' }),
      `process.mainModule.require('fs').writeFileSync('executed.txt', 'bad')`,
    ]) {
      const result = invoke({ response, path: '../outside.mjs', code: 'throw new Error("caller code")' });
      assert.equal(result.accepted, false);
      assert.equal(fs.existsSync(responsePath), false);
    }
    assert.equal(fs.existsSync(path.join(root, 'executed.txt')), false);
    const input = JSON.parse(fs.readFileSync(path.join(data, 'input.json'), 'utf8'));
    input.files[0].content = 'Mutated after hashing';
    fs.writeFileSync(path.join(data, 'input.json'), JSON.stringify(input));
    assert.equal(invoke({ response: JSON.stringify(valid) }).accepted, false);
    assert.equal(fs.existsSync(responsePath), false);
    fs.writeFileSync(path.join(data, 'input.json'), 'x'.repeat(262145));
    const oversized = invoke({ response: JSON.stringify(valid) });
    assert.equal(oversized.accepted, false);
    assert.match(oversized.error, /Review input exceeds limit/);
    assert.equal(fs.existsSync(responsePath), false);
    fs.writeFileSync(path.join(data, 'input.json'), JSON.stringify(manifest));
    fs.rmSync(validatorPath);
    const missing = invoke({ response: JSON.stringify(valid) });
    assert.equal(missing.accepted, false);
    assert.match(missing.error, /Cannot find module/);
    assert.equal(fs.existsSync(responsePath), false);
    assert.match(code, /subprocess\.run\(\["node", "--input-type=module", "-e", preflight\]/);
    assert.match(code, /input=data/);
    assert.match(code, /timeout=10/);
    assert.doesNotMatch(code, /shell\s*=\s*True/);
  });
});

test('prompt allows bounded correction but never dropping supported findings or replacing final validation', () => {
  const body = matter(fs.readFileSync(
    new URL('../.github/workflows/skill-security-review.md', import.meta.url), 'utf8',
  )).content;
  assert.match(body, /Obtain exactly one successful submission/);
  assert.match(body, /accepted: false.*nothing was persisted/);
  assert.match(body, /Never change or drop a supported finding just to make\s+validation pass/);
  assert.match(body, /at most three submission attempts/);
  assert.match(body, /After `accepted: true`,\s+stop submitting/);
  assert.match(body, /does not replace independent final validation/);
  const finalValidation = workflow.jobs.report.steps.find(step => step.id === 'validate').with.script;
  assert.match(finalValidation, /helper\.validatePublishedReport/);
  assert.match(finalValidation, /AGENT_RESULT !== "success"/);
});

test('compiled collection retains only trusted checkout validator bytes for preflight, not transport-provided code', () => {
  const lock = matter(`---\n${fs.readFileSync(
    new URL('../.github/workflows/skill-security-review.lock.yml', import.meta.url), 'utf8',
  )}\n---`).data;
  const script = lock.jobs.agent.steps.find(step =>
    step.name === 'Collect one bundle and remove all repository instruction discovery').with.script;
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'skill-review-trusted-copy-'));
  try {
    fs.mkdirSync(path.join(root, '.github', 'workflows'), { recursive: true });
    fs.mkdirSync(path.join(root, 'scripts'));
    const validator = fs.readFileSync(new URL('./skill-review.js', import.meta.url));
    fs.writeFileSync(path.join(root, 'scripts', 'skill-review.js'), validator);
    fs.writeFileSync(path.join(root, '.github', 'workflows', 'skill-security-review.md'), 'Trusted workflow');
    fs.writeFileSync(path.join(root, 'AGENTS.md'), 'Untrusted discovery file');
    let collected = false;
    const trustedRequire = name => {
      if (name === 'node:fs') return fs;
      if (name === 'node:path') return path;
      if (name === 'node:child_process') return {
        execFileSync(executable, args, options) {
          assert.equal(executable, process.execPath);
          assert.deepEqual(args.slice(0, 4), ['scripts/skill-review.js', 'collect', '--skill', 'example']);
          assert.equal(options.cwd, root);
          fs.writeFileSync(path.join(root, '.review-data', 'input.json'), JSON.stringify(manifest));
          collected = true;
        },
      };
      throw new Error(`Unexpected require: ${name}`);
    };
    new Function('require', 'process', script)(trustedRequire, {
      execPath: process.execPath, env: { GITHUB_WORKSPACE: root, SKILL_ID: 'example', PUBLISH: 'false' },
    });
    assert.equal(collected, true);
    assert.deepEqual(fs.readFileSync(path.join(root, '.review-data', 'validator.mjs')), validator);
    assert.equal(fs.existsSync(path.join(root, 'AGENTS.md')), false);
    assert.equal(fs.existsSync(path.join(root, 'scripts')), false);
    assert.equal(fs.existsSync(path.join(root, '.review-data', 'response.json')), false);
    const transport = workflow['post-steps'].find(step => step.with?.name === 'skill-review-transport');
    assert.doesNotMatch(transport.with.path, /validator/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('review artifact uploads explicitly include the hidden review files', () => {
  const transport = workflow['post-steps'].find(step => step.with?.name === 'skill-review-transport');
  const report = workflow.jobs.report.steps.find(step => step.with?.name === 'skill-security-review');
  for (const step of [transport, report]) assert.equal(step.with['include-hidden-files'], true);
  assert.deepEqual(transport.with.path.trim().split('\n'), [
    '.review-data/input.json', '.review-data/response.json',
  ]);
});

test('independent skills do not share workflow or engine concurrency groups', () => {
  const lock = matter(`---\n${fs.readFileSync(
    new URL('../.github/workflows/skill-security-review.lock.yml', import.meta.url), 'utf8',
  )}\n---`).data;
  for (const config of [lock.concurrency, lock.jobs.agent.concurrency]) {
    assert.match(config.group, /\$\{\{ inputs\.skill \|\| inputs\.fixture \}\}/);
    assert.equal(config['cancel-in-progress'] ?? false, false);
  }
  assert.notEqual(lock.concurrency.group, lock.jobs.agent.concurrency.group);
});

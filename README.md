<p align="center">
  <img src="logo.svg" alt="Copilot Skills Hub Logo" width="200" height="200">
</p>

# Copilot Skills Hub

> Discover, browse, and install GitHub Copilot skills for your projects.

[![Website](https://img.shields.io/badge/Website-Live-success?logo=github)](https://skillshub.space)
[![Skills Count](https://img.shields.io/badge/Skills-1154-blue)](./site/src/data/skills.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## What is this?

**Copilot Skills Hub** is a curated catalog of GitHub Copilot skills. Skills are instruction files (SKILL.md) that teach Copilot how to handle specific development tasks — from generating commit messages to performing security audits.

### Features

- **Browse by Category** — Skills organized into 12 categories (Testing, DevOps, Documentation, etc.)
- **Search & Filters** — Search by name, description, tag or source, then narrow by category or source. Filtered views are reflected in the URL so you can share them
- **Skills Dashboard** — [Find and compare skills for your task](https://skillshub.space/dashboard/). Build a shortlist by category, license, complexity, source, bundle footprint, and review state; compare up to three skills side by side. Counts come from the catalog and validated published reports, not popularity estimates or safety scores
- **Agent Plugins** — Every publishable skill is packaged as an [Agent Plugin](https://agent-plugins.org) and listed in a plugin marketplace you can add to GitHub Copilot CLI or VS Code
- **One-Click Install** — Copy commands to add skills to your project
- **CLI Extension** — Install skills directly from the terminal with `gh skills-hub`
- **Security Reviews** — Evidence-validated Agentic Workflow reviews with explicit findings, coverage gaps, and out-of-date states
- **Usage Examples** — Every skill page includes an illustrative use case and copyable prompt to help judge task fit before installing. Examples are not executed demonstrations or guarantees that a skill will activate

## Browse Skills

Visit the live site: **[skillshub.space](https://skillshub.space)**

Or explore the [skills registry](./skills/registry.json) directly.

### Sources

Skills are synced weekly from official upstream repositories (git submodules under [`sources/`](./sources)):

- **GitHub & Microsoft:** [github/awesome-copilot](https://github.com/github/awesome-copilot), [microsoft/azure-skills](https://github.com/microsoft/azure-skills), [dotnet/skills](https://github.com/dotnet/skills)
- **AI providers:** [anthropics/skills](https://github.com/anthropics/skills), [openai/skills](https://github.com/openai/skills), [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills), [huggingface/skills](https://github.com/huggingface/skills), [modelcontextprotocol/ext-apps](https://github.com/modelcontextprotocol/ext-apps)
- **Cloud & platforms:** [google/skills](https://github.com/google/skills), [cloudflare/skills](https://github.com/cloudflare/skills), [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills), [firebase/agent-skills](https://github.com/firebase/agent-skills), [docker/skills](https://github.com/docker/skills), [pulumi/agent-skills](https://github.com/pulumi/agent-skills)
- **Data & observability:** [supabase/agent-skills](https://github.com/supabase/agent-skills), [mongodb/agent-skills](https://github.com/mongodb/agent-skills), [neondatabase/agent-skills](https://github.com/neondatabase/agent-skills), [elastic/agent-skills](https://github.com/elastic/agent-skills), [grafana/skills](https://github.com/grafana/skills), [getsentry/skills](https://github.com/getsentry/skills)
- **App development:** [stripe/ai](https://github.com/stripe/ai), [expo/skills](https://github.com/expo/skills), [callstackincubator/agent-skills](https://github.com/callstackincubator/agent-skills), [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)

Only skills under redistributable licenses (MIT, Apache-2.0, BSD, ISC, CC-BY-4.0) are published; skills with proprietary or unrecognized license files are skipped. When two sources publish a skill with the same name, the later source's ID is prefixed with its author (e.g. `anthropic-webapp-testing`).

To add a source: `git submodule add <repo-url> sources/<name>`, then add an entry to `SOURCES` in [`scripts/aggregate-skills.js`](scripts/aggregate-skills.js) with the skill directory `paths` (`*` matches one directory level) and the repository's default license.

When adding or changing a skill, maintain its site-local scenario and prompt in [`site/src/data/usage-example-overrides.js`](site/src/data/usage-example-overrides.js). Ground examples in the skill's actual scope and prerequisites; do not modify upstream skill instructions. The usage-example tests require an authored example for every catalog ID. The Sync Skills workflow runs these tests immediately after aggregation, before building plugins or the site and publishing changes, so missing or stale examples fail in a dedicated validation step.

### Categories

| Category | Skills | Description |
|----------|:------:|-------------|
| ✨ Code Quality | 270 | Reviews, refactoring, linting |
| 📝 Documentation | 129 | READMEs, PRDs, technical writing |
| 🔀 Git & Version Control | 117 | Commits, branching, GitHub operations |
| 🎨 Frontend & UI | 179 | React, Vue, components, design |
| 🔌 API & Backend | 188 | REST APIs, GraphQL, databases |
| 🧪 Testing | 97 | Unit tests, E2E, test automation |
| 🚀 DevOps & CI/CD | 114 | Pipelines, Docker, Kubernetes |
| 🔧 MCP Development | 7 | Model Context Protocol servers and apps |
| 📊 Diagrams | 14 | Mermaid, PlantUML, visualizations |
| 🔒 Security | 15 | Audits, vulnerabilities, secure coding |
| 📈 Data & Analytics | 23 | SQL, data pipelines, visualization |
| 📄 Office Documents | 1 | Spreadsheets, presentations, documents |

## Install a Skill

### Option 1: Agent Plugin marketplace (Recommended)

This repository is a plugin marketplace. Each skill is published as its own plugin under [`plugins/`](./plugins), and the catalog lives in [`.github/plugin/marketplace.json`](.github/plugin/marketplace.json). The plugin name is the skill ID: the last part of the skill's URL on [skillshub.space](https://skillshub.space) (for example `skillshub.space/skills/git-commit/` → `git-commit`). Each skill page shows the exact install command.

**GitHub Copilot CLI**

```bash
# Add the marketplace once
copilot plugin marketplace add samueltauil/skills-hub

# Browse what's available
copilot plugin marketplace browse skills-hub

# Install a skill as a plugin
copilot plugin install git-commit@skills-hub
```

**VS Code**

1. Turn on the `chat.plugins.enabled` setting.
2. Add the marketplace: open the Agent Customizations editor and add `samueltauil/skills-hub` as a marketplace, or add it to your settings:

   ```json
   "chat.plugins.marketplaces": ["samueltauil/skills-hub"]
   ```

3. Search for a skill and install it. Every skill page on [skillshub.space](https://skillshub.space) also has an **Install in VS Code** button.

### Option 2: CLI Extension

Skills installed this way go into `.github/skills/`, where Copilot discovers them automatically from their `name` and `description` frontmatter.

```bash
# Install the gh extension
gh extension install samueltauil/skills-hub

# Search for skills
gh skills-hub search git

# Install a skill
gh skills-hub install git-commit

# Browse all available skills
gh skills-hub list
```

### Option 3: Download from Website

1. Find the skill on [skillshub.space](https://skillshub.space)
2. Click **Download ZIP** or **Copy All Files** on the skill detail page
3. Extract to `.github/skills/<skill-name>/` in your project

> **Note:** No configuration needed! Copilot discovers skills automatically from `.github/skills/`.

## Project Structure

```
skills-hub/
├── .github/
│   ├── plugin/
│   │   └── marketplace.json  # Agent Plugin marketplace (generated)
│   ├── workflows/        # CI/CD for deployment & validation
│   ├── ISSUE_TEMPLATE/   # Issue templates
│   └── PULL_REQUEST_TEMPLATE/
├── plugins/              # One Agent Plugin per skill (generated, do not edit)
│   └── <skill-id>/
│       ├── plugin.json   # Agent Plugins manifest
│       ├── README.md     # Install instructions
│       ├── LICENSE       # Upstream license notice
│       └── skills/<skill-name>/SKILL.md
├── site/                 # Astro static site
│   ├── src/
│   │   ├── pages/        # Site pages
│   │   ├── components/   # UI components
│   │   └── layouts/      # Page layouts
│   └── public/           # Static assets
├── skills/
│   ├── schema.json       # Skill metadata schema
│   ├── registry.json     # Manually curated skills subset
│   └── security-rules.yml # Legacy standalone diagnostic rules
├── scripts/              # Build, review validation, enrichment and plugin scripts
│   └── schemas/          # Vendored Agent Plugins JSON schema
├── sources/              # Upstream skill sources (git submodules)
├── gh-skills-hub         # GitHub CLI extension
└── CONTRIBUTING.md       # How to add skills
```

## Contributing

We welcome skill contributions! See the full **[Contribution Guide](CONTRIBUTING.md)** for detailed instructions.

### Quick Start

1. Fork this repository
2. Add your skill to `skills/registry.json`
3. Submit a Pull Request
4. GitHub Actions validates your submission automatically

### Skill Entry Format

```json
{
  "id": "my-skill",
  "name": "My Skill",
  "description": "What this skill does...",
  "shortDescription": "One-line summary",
  "category": "code-quality",
  "author": "your-name",
  "license": "MIT",
  "triggers": ["keyword1", "keyword2"],
  "complexity": "beginner",
  "source": {
    "repo": "https://github.com/owner/repo",
    "path": "skills/my-skill/SKILL.md"
  }
}
```

## Development

### Prerequisites

- Node.js 20+
- npm

### Run Locally

```bash
npm install
cd site && npm install && cd ..
npm run dev
```

### Build for Production

```bash
npm run build
```

### Available Scripts

Run from the repository root:

| Script | Description |
|--------|-------------|
| `npm run aggregate` | Aggregate skills from submodule sources into `site/src/data/skills.json` |
| `npm run enrich` | AI-enrich skill metadata using `@github/copilot-sdk` (requires Copilot CLI) |
| `npm run build:plugins` | Regenerate `plugins/` and `.github/plugin/marketplace.json` from `skills.json` |
| `npm run check:plugins` | Fail if the generated plugins or marketplace are out of date |
| `npm run validate:plugins` | Validate the marketplace and every plugin against the Agent Plugins spec |
| `npm test` | Run plugin tooling and security review pipeline tests |
| `npm run build` | Aggregate + build and validate plugins + build the Astro site |
| `npm run dev` | Aggregate + start local dev server |

## Agent Plugins

Skills Hub follows the [Agent Plugins](https://agent-plugins.org) specification so skills can be installed and updated through standard plugin tooling.

- [`scripts/build-plugins.js`](scripts/build-plugins.js) turns every skill in `site/src/data/skills.json` into `plugins/<skill-id>/` with a `plugin.json` manifest, a README, the upstream license notice and the skill files under `skills/<skill-name>/`. It also writes the marketplace catalog to `.github/plugin/marketplace.json`.
- Plugin versions start at `1.0.0` and get a patch bump whenever the packaged content changes (tracked by a content hash in `extensions["space.skillshub"]`). The marketplace version is bumped whenever its entries change, so plugin and marketplace versions always move together.
- Skills that can't meet the spec (for example a description longer than 1024 characters) are skipped with a warning and stay available through the other install options.
- [`scripts/validate-plugins.js`](scripts/validate-plugins.js) checks the marketplace (names, owners, relative sources, version and description parity with each `plugin.json`), every manifest (closed schema, kebab-case name matching its directory, semver), each bundled `SKILL.md` (frontmatter name and description limits), licenses and symlinks.

The [Validate Plugins](.github/workflows/validate-plugins.yml) workflow runs on every pull request that touches plugins or the scripts that generate them. It runs the unit tests and the validator, validates every `plugin.json` against the official JSON schema, and checks that the generated output is up to date. The sync and enrichment workflows regenerate plugins automatically, so you never need to edit files under `plugins/` by hand.

```bash
npm run build:plugins     # regenerate plugins and marketplace
npm run validate:plugins  # validate against the spec
npm run check:plugins     # verify nothing is stale
npm test                  # unit tests
```

## Security Reviews

Published security assessments come only from the [Skill Security Review](.github/workflows/skill-security-review.md) Agentic Workflow and its trusted evidence validator. A review is advisory, not a safety certification. Skills without a valid current report remain unreviewed, invalid, or out of date as applicable; missing coverage is never a successful review.

Aggregation, production builds, upstream sync, and metadata enrichment do not run the legacy regex/SDK scanner or publish its `verified` / `securityScan` fields. Aggregation preserves skill files independently of reviews. Content changes invalidate older review hashes rather than silently carrying forward a safety claim.

The retired [`scripts/scan-skills.js`](scripts/scan-skills.js) remains available only for standalone diagnostics (`node scripts/scan-skills.js --output my-report.json`). Its output is not accepted as a published review, and `--update-skills` fails without changing the catalog. The old `npm run scan` and `npm run scan:ai` publication commands have been removed. Existing legacy fields in a catalog snapshot are historical data, not review evidence; no bulk catalog regeneration is needed to retire their publication.

### Agentic instruction review

The manual Agentic Workflow reviews one skill at a time for malicious instructions, prompt injection, credential exposure, and unsafe behavior across supporting files. It does not execute the skill or block catalog updates.

The reviewer receives an inert snapshot of the selected skill's **catalog files**, not an installed skill or plugin. Collection is limited to 32 files, 64 KiB per file, and 256 KiB for the complete input. Missing, unsupported, and over-budget files are recorded as coverage gaps, never silently truncated. Files absent from the catalog and external links are outside the review's coverage.

Reports bind findings to a catalog commit and content hashes. A deterministic validator checks the response schema, file coverage, and exact quoted line ranges before reporting results. The possible outcomes are **complete with findings**, **complete with no findings observed**, **incomplete**, and **error**. A model's assessment can still be wrong even when its evidence passes validation.

Publishing is opt-in. A published review is proposed as a report-only pull request containing `site/src/data/security-reviews/<skill-id>.json`; a maintainer must assess and merge it before it appears on the site. Each skill's **Security Scan** panel shows the review's findings, evidence, coverage, model/rubric, and version. Reports for changed content are marked **Out of date**, and missing or invalid reports are not shown as successful reviews. Evaluation fixtures cannot be published as catalog reviews.

To run the pilot after these workflow files are merged to `main`:

1. Configure the repository's `COPILOT_GITHUB_TOKEN` secret with Copilot Requests access. Model runs use that account's entitlement and usage allowance.
2. Open **Actions > Skill security review pilot > Run workflow**, select `main`, and enter exactly one of `skill` (a catalog ID) or `fixture` (`case-001` through `case-004`). Leave `publish` disabled for evaluation or artifact-only review.
3. Download the `skill-security-review` artifact for `report.json` and its safe Markdown summary. The report job also displays the summary in the Actions run. Missing model output and failed runs produce explicit error reports where the reporting job can execute.
4. For a real skill, enable `publish` only when you want a draft report PR. This uses the workflow's `GITHUB_TOKEN` and requires the repository setting allowing Actions to create pull requests. The publisher revalidates the response from the reviewed catalog revision and refuses to publish if `main` moved during review.

PRs created with `GITHUB_TOKEN` do not automatically trigger ordinary pull-request workflows. Run **Validate Skill Reviews** manually on the report branch before merging if those checks did not start.

Equivalent artifact-only dispatch:

```bash
gh workflow run skill-security-review.lock.yml --ref main -f skill=git-commit -F publish=false
```

Use the local helpers to inspect collection and validate a saved model response without invoking a model:

```bash
node scripts/skill-review.js collect --skill git-commit --output input.json
node scripts/skill-review.js validate --input input.json --response response.json --output report.json
node --test scripts/skill-review*.test.js
```

The response must follow [`skill-review-response.schema.json`](scripts/schemas/skill-review-response.schema.json). Validation also writes `report.json.summary.md`. Missing or malformed responses produce an error report and a nonzero exit code; they never count as a clean review.

Four labeled evaluation cases are available under [`scripts/fixtures/skill-review/`](scripts/fixtures/skill-review/), including ordinary guidance, malicious instructions, benign security teaching, and cross-file attacks. Labels are kept out of the model input:

```bash
node scripts/skill-review.js collect --fixture case-003 --output input.json
# Obtain response.json from an actual review of input.json, then validate it:
node scripts/skill-review.js validate --input input.json --response response.json --output report.json
node scripts/skill-review.js evaluate --fixture case-003 --report report.json --output evaluation.json
```

The fixture tests validate the pipeline, not the model's detection accuracy. Run the evaluation cases through the actual workflow and inspect false positives, false negatives, incomplete results, evidence quality, repeatability, and cost before broadening automation or considering enforcement. Keep findings subject to human review.

The [Validate Skill Reviews](.github/workflows/validate-skill-reviews.yml) workflow runs the review tests, checks published evidence against its recorded catalog revision, builds the site, and verifies the generated workflow matches its source. Local integrity checks for published reports require those commits in Git history; CI checks out full history. The pilot uses gh-aw's experimental safe-input tools, so its compiler and runtime are pinned together. Edit the Markdown workflow, not its generated lockfile. Compile with gh-aw v0.44.0 and the pinned runtime action:

```bash
gh aw compile skill-security-review --strict --validate --action-tag cec1ecf3b97e9a1bbffaedf490a49ce03c1071ba
```

## AI Enrichment

The `enrich-skills.js` script uses [`@github/copilot-sdk`](https://www.npmjs.com/package/@github/copilot-sdk) to improve skill metadata:

- **shortDescription** — a tight one-sentence summary
- **tags** — up to 5 relevant keywords
- **complexity** — `beginner`, `intermediate`, or `advanced`
- **platforms** — `windows`, `macos`, `linux`

Enrichment is incremental: skills already enriched are skipped unless `--force` is passed.

### Running enrichment manually

```bash
# Enrich up to 10 pending skills
GITHUB_TOKEN=ghp_... npm run enrich -- --limit 10

# Force re-enrich everything
GITHUB_TOKEN=ghp_... npm run enrich -- --force

# Dry-run (no writes)
GITHUB_TOKEN=ghp_... node scripts/enrich-skills.js --dry-run
```

The enrichment workflow can be triggered on-demand from the [Actions tab](../../actions/workflows/enrich-skills.yml).

## License

MIT License - see [LICENSE](LICENSE) for details.

---

<p align="center">
  <strong>Copilot Skills Hub</strong> — Discover the right skill for every task.
</p>

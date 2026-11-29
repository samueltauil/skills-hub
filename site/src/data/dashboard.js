import { getSecurityReview, summarizeSecurityReview } from './security-reviews.js';

export const reviewLabels = {
  'complete-no-findings': ['Complete · no findings observed', 'Current files reviewed; no concerns reported.'],
  'complete-with-findings': ['Complete · findings to assess', 'Current files reviewed; inspect the reported concerns.'],
  incomplete: ['Incomplete', 'Review or file coverage is unfinished.'],
  stale: ['Out of date', 'Catalog content changed since the review.'],
  error: ['Failed', 'The review could not finish because of an error.'],
  invalid: ['Report unavailable', 'Published data did not pass report validation.'],
  'not-reviewed': ['Not reviewed', 'No published report for this skill.'],
};

/**
 * A compact decision index, not file contents or an inferred recommendation score.
 * Unknown footprints stay unknown, rather than sorting as zero-cost bundles.
 * @param {DashboardSkill[]} skills
 * @param {Record<string, unknown>} [reports]
 */
export function buildDecisionCatalog(skills, reports = {}) {
  return skills.map(skill => {
    const review = getSecurityReview(Object.hasOwn(reports, skill.id) ? reports[skill.id] : undefined, skill);
    const summary = summarizeSecurityReview(review);
    const files = Array.isArray(skill.files) ? skill.files : null;
    const description = skill.description || skill.shortDescription || 'No description provided.';
    return {
      id: skill.id,
      name: skill.name || skill.id,
      description: description.length > 240 ? `${description.slice(0, 237).trimEnd()}…` : description,
      search: [skill.name, skill.id, description, ...(skill.tags || [])].filter(Boolean).join(' ').toLowerCase(),
      category: skill.category || 'general',
      source: skill.source?.repoName || 'unknown',
      license: skill.license || 'Not specified',
      complexity: skill.complexity || 'Not specified',
      fileCount: files?.length ?? null,
      byteCount: files && files.every(file => typeof file.content === 'string')
        ? files.reduce((total, file) => total + new TextEncoder().encode(file.content).length, 0) : null,
      scriptCount: files ? files.filter(file => /\.(?:sh|bash|ps1|py|js|mjs|cjs|ts|bat|cmd)$/i.test(file.path)).length : null,
      reviewStatus: review.status,
      reviewLabel: reviewLabels[review.status][0],
      reviewCoverage: summary.coverage,
      reviewMessage: review.message,
    };
  });
}

/**
 * @typedef {import('./security-reviews.js').ReviewSkill & {
 * category?: string, license?: string, complexity?: string,
 * description?: string, shortDescription?: string, tags?: string[]
 * }} DashboardSkill
 */

/** @param {number} count @param {number} total */
export function percentage(count, total) {
  return total === 0 ? 0 : count / total * 100;
}

/**
 * Counts catalog entries, not upstream repository contents. Source groups match
 * the browse page's repoName filter; unknown metadata remains visible.
 * @param {DashboardSkill[]} skills
 * @param {Record<string, unknown>} [reports] Published JSON keyed by skill ID.
 */
export function aggregateDashboard(skills, reports = {}) {
  const groups = { categories: new Map(), sources: new Map(), licenses: new Map(), complexities: new Map() };
  const reviews = {
    'complete-no-findings': 0,
    'complete-with-findings': 0,
    incomplete: 0,
    stale: 0,
    error: 0,
    invalid: 0,
    'not-reviewed': 0,
  };
  let fileCount = 0;
  for (const skill of skills) {
    for (const [group, key] of [
      [groups.categories, skill.category || 'general'],
      [groups.sources, skill.source?.repoName || 'unknown'],
      [groups.licenses, skill.license || 'Not specified'],
      [groups.complexities, skill.complexity || 'Not specified'],
    ]) {
      group.set(key, (group.get(key) || 0) + 1);
    }
    fileCount += skill.files?.length || 0;
    const input = Object.hasOwn(reports, skill.id) ? reports[skill.id] : undefined;
    reviews[getSecurityReview(input, skill).status]++;
  }
  const distribution = (group) => [...group]
    .map(([id, count]) => ({ id, count, percentage: percentage(count, skills.length) }))
    .sort((a, b) => b.count - a.count || a.id.localeCompare(b.id, 'en'));
  const completeCount = reviews['complete-no-findings'] + reviews['complete-with-findings'];
  return {
    skillCount: skills.length,
    categoryCount: groups.categories.size,
    sourceCount: [...groups.sources.keys()].filter(id => id !== 'unknown').length,
    unknownSourceCount: groups.sources.get('unknown') || 0,
    fileCount,
    categories: distribution(groups.categories),
    sources: distribution(groups.sources),
    licenses: distribution(groups.licenses),
    complexities: distribution(groups.complexities),
    reviews,
    completeCount,
    completePercentage: percentage(completeCount, skills.length),
  };
}

/**
 * @typedef {ReturnType<typeof import('./dashboard.js').buildDecisionCatalog>[number]} DecisionEntry
 * @typedef {Partial<Record<'q' | 'category' | 'source' | 'license' | 'complexity' | 'reviewStatus' | 'footprint' | 'sort', string>>} DecisionFilters
 */

/**
 * @param {DecisionEntry[]} entries
 * @param {DecisionFilters} [filters]
 */
export function selectCandidates(entries, filters = {}) {
  const terms = (filters.q || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = entries.filter(entry =>
    terms.every(term => `${entry.search} ${entry.source} ${entry.category}`.toLowerCase().includes(term)) &&
    ['category', 'source', 'license', 'complexity', 'reviewStatus'].every(key => !filters[key] || entry[key] === filters[key]) &&
    (!filters.footprint || (entry.fileCount !== null && (
      filters.footprint === 'single' ? entry.fileCount === 1 :
      filters.footprint === 'small' ? entry.fileCount >= 1 && entry.fileCount <= 5 :
      filters.footprint === 'large' ? entry.fileCount > 5 : false
    )))
  );
  const byName = (a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base', numeric: true }) || a.id.localeCompare(b.id, 'en');
  return matches.sort((a, b) => {
    if (filters.sort === 'name') return byName(a, b);
    const key = filters.sort === 'bytes' ? 'byteCount' : 'fileCount';
    return (a[key] ?? Infinity) - (b[key] ?? Infinity) || byName(a, b);
  });
}

/** @param {string[]} selected @param {string} id @param {number} [limit] */
export function toggleComparison(selected, id, limit = 3) {
  if (selected.includes(id)) return selected.filter(value => value !== id);
  return selected.length < limit ? [...selected, id] : selected;
}

/** @param {number | null} bytes */
export function formatFootprint(bytes) {
  if (bytes === null) return 'Size not specified';
  if (bytes < 1024) return `${bytes} B`;
  return `${new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(bytes / 1024)} KiB`;
}

/**
 * Removal can eliminate the focused card without its original shortlist card
 * being visible (for example, a comparison restored from a bookmarked URL).
 * @param {(HTMLButtonElement | null | undefined)[]} buttons
 * @param {HTMLInputElement} searchInput
 */
export function focusComparisonFallback(buttons, searchInput) {
  const target = buttons.find(button => button && !button.hidden && !button.disabled) || searchInput;
  target.focus();
}

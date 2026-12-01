export function findSuggestions(skills, query) {
  const normalized = query.trim().toLowerCase();
  if (normalized.length < 2) return [];
  const terms = normalized.split(/\s+/);
  return skills.map(skill => {
    const name = skill.name.toLowerCase();
    const id = skill.id.toLowerCase();
    const searchable = [name, id, skill.category, skill.source, ...skill.tags].join(' ').toLowerCase();
    if (!terms.every(term => searchable.includes(term))) return null;
    const score = name === normalized || id === normalized ? 0
      : name.startsWith(normalized) || id.startsWith(normalized) ? 1
      : terms.every(term => `${name} ${id}`.includes(term)) ? 2 : 3;
    return { skill, score };
  }).filter(Boolean)
    .sort((a, b) => a.score - b.score || a.skill.name.localeCompare(b.skill.name) || a.skill.id.localeCompare(b.skill.id))
    .slice(0, 5).map(result => result.skill);
}

export function initHomeAutocomplete(root) {
  const document = root.ownerDocument;
  const window = document.defaultView;
  const input = root.querySelector('input');
  const popup = root.querySelector('[data-suggestions]');
  const list = root.querySelector('[role="listbox"]');
  const message = root.querySelector('[data-suggestion-message]');
  const status = root.querySelector('[role="status"]');
  const allResults = root.querySelector('[data-all-results]');
  let skills;
  let loading;
  let failed = false;
  let dismissed = true;
  let composing = false;
  let matches = [];
  let active = -1;

  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-controls', list.id);
  input.setAttribute('aria-expanded', 'false');

  function select(index) {
    active = index;
    Array.from(list.children).forEach((option, i) => option.setAttribute('aria-selected', String(i === index)));
    if (index < 0) {
      input.removeAttribute('aria-activedescendant');
    } else {
      const option = list.children[index];
      input.setAttribute('aria-activedescendant', option.id);
      option.scrollIntoView({ block: 'nearest' });
    }
  }

  function close() {
    dismissed = true;
    popup.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    select(-1);
    status.textContent = '';
  }

  function render() {
    if (dismissed || composing || document.activeElement !== input) return;
    const query = input.value.trim();
    if (query.length < 2) {
      close();
      return;
    }
    matches = skills ? findSuggestions(skills, query) : [];
    select(-1);
    list.replaceChildren();
    for (const [index, skill] of matches.entries()) {
      const option = document.createElement('a');
      option.id = `${list.id}-${index}`;
      option.href = `${root.dataset.resultsUrl}${encodeURIComponent(skill.id)}/`;
      option.tabIndex = -1;
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', 'false');
      const name = document.createElement('span');
      name.className = 'suggestion-name';
      name.textContent = skill.name;
      const details = document.createElement('span');
      details.className = 'suggestion-details';
      details.textContent = [skill.category, skill.source].filter(Boolean).join(' · ');
      option.append(name, details);
      // Keep input focus until the native link click, including on touch.
      option.addEventListener('pointerdown', event => {
        if (event.button === 0) event.preventDefault();
      });
      list.append(option);
    }
    message.textContent = failed ? 'Suggestions unavailable. You can still search the full catalog.'
      : !skills ? 'Loading suggestions…'
      : matches.length ? 'Suggested skills'
      : 'No quick matches. Try searching the full catalog.';
    allResults.href = `${root.dataset.resultsUrl}?q=${encodeURIComponent(query)}`;
    allResults.textContent = `Search all results for “${query}” →`;
    popup.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    status.textContent = matches.length
      ? `${matches.length} suggestions available. Use Up and Down arrow keys to choose a skill, then Enter to open it.`
      : message.textContent;
  }

  async function refresh() {
    dismissed = false;
    render();
    if (composing || input.value.trim().length < 2 || skills || failed) return;
    if (!loading) {
      loading = (async () => {
        try {
          const response = await window.fetch(root.dataset.indexUrl);
          if (!response.ok) throw new Error(`Search index request failed (${response.status})`);
          const data = await response.json();
          if (!Array.isArray(data) || !data.every(skill => skill
            && ['id', 'name', 'category', 'source'].every(key => typeof skill[key] === 'string')
            && Array.isArray(skill.tags) && skill.tags.every(tag => typeof tag === 'string'))) {
            throw new Error('Invalid search index');
          }
          skills = data;
        } catch (error) {
          failed = true;
          window.console.warn('Could not load homepage search suggestions.', error);
        }
      })();
    }
    await loading;
    render();
  }

  input.addEventListener('input', refresh);
  input.addEventListener('focus', refresh);
  input.addEventListener('compositionstart', () => { composing = true; close(); });
  input.addEventListener('compositionend', () => { composing = false; refresh(); });
  // Capture before the form's existing Enter-to-search handler.
  input.addEventListener('keydown', event => {
    if (event.isComposing || event.keyCode === 229 || composing) return;
    if (event.key === 'Escape' && !popup.hidden) {
      event.preventDefault();
      close();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (popup.hidden) { dismissed = false; render(); }
      if (popup.hidden || !matches.length) return;
      event.preventDefault();
      const next = event.key === 'ArrowDown'
        ? (active + 1) % matches.length
        : (active < 0 ? matches.length - 1 : (active - 1 + matches.length) % matches.length);
      select(next);
    } else if (event.key === 'Enter' && !popup.hidden && active >= 0) {
      event.preventDefault();
      window.location.href = list.children[active].href;
    } else if (event.key === 'Tab') {
      select(-1);
    }
  }, { capture: true });
  root.addEventListener('focusout', event => {
    if (!root.contains(event.relatedTarget)) close();
  });
  document.addEventListener('pointerdown', event => {
    if (!root.contains(event.target)) close();
  });
}

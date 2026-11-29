export async function copyUsagePrompt(button, prompt, status, clipboard = globalThis.navigator?.clipboard) {
  button.disabled = true;
  status.textContent = '';
  try {
    if (!clipboard?.writeText) throw new Error('Clipboard unavailable');
    await clipboard.writeText(prompt.textContent || '');
    status.textContent = 'Prompt copied.';
  } catch {
    status.textContent = 'Could not copy. Select the prompt text and copy it manually.';
  } finally {
    button.disabled = false;
  }
}

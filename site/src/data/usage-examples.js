import { usageExampleOverrides } from './usage-example-overrides.js';

/** Site-local illustrations, never instructions added to an installed skill. */
export function getUsageExample(skill) {
  if (typeof skill?.id !== 'string' || !skill.id) {
    throw new Error('Usage examples require a skill id');
  }
  if (!Object.hasOwn(usageExampleOverrides, skill.id)) {
    throw new Error(`Add a curated usage example for ${skill.id}`);
  }
  return { ...usageExampleOverrides[skill.id], origin: 'curated' };
}

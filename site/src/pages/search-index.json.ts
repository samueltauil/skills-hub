import type { APIRoute } from 'astro';
import skillsData from '../data/skills.json';
import { categoryMeta } from '../data/categories';

export const GET: APIRoute = () => Response.json(skillsData.skills.map(skill => ({
  id: skill.id,
  name: skill.name,
  category: categoryMeta[skill.category]?.name || skill.category || 'General',
  source: skill.source?.repoName || '',
  tags: skill.tags || [],
})));

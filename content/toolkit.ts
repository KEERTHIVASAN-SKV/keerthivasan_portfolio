/** Toolkit groups, unchanged from the previous site. */

export interface ToolGroup {
  label: string;
  items: string[];
}

export const toolkit: ToolGroup[] = [
  { label: 'Languages', items: ['Java', 'Python', 'JavaScript', 'SQL', 'HTML', 'CSS'] },
  { label: 'Frontend', items: ['React.js', 'React Native', 'Flutter'] },
  { label: 'Backend', items: ['Node.js', 'Express.js', 'PHP', 'Django', 'FastAPI'] },
  { label: 'Databases & tools', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Supabase', 'Git'] },
  { label: 'Exploring', items: ['Generative AI', 'LLM integration', 'API design', 'UI/UX'] },
];

export const toolkitNote = 'A working toolkit, not a claim of equal proficiency across every technology.';

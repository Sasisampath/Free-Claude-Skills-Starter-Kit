import { skillDocs } from './skill-docs';
export const JOIN_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScD_Y86bbMJ5cx5wabySzBBPX0wMALK0l253qtHp8VbASmTzA/viewform';
export const ZIP_URL = '/downloads/JazzHQ-Claude-Skills-Starter-Kit.zip';
export type SkillInfo = { slug: string; label: string; category: string; purpose: string; example: string; outcome: string; code: string };
export const skills: SkillInfo[] = [
  {slug:'business-research',label:'Business research',category:'RESEARCH',purpose:'Turn a question and credible source material into structured market insights — without made-up facts.',example:'Research a fictional appointment-booking service for neighborhood bakeries.',outcome:'Evidence table · competitor comparison · next steps',code:skillDocs['business-research']},
  {slug:'meeting-summary',label:'Meeting summary',category:'OPERATIONS',purpose:'Convert meeting notes into a factual recap with decisions, action owners and unresolved questions.',example:'Summarize a fictional product planning conversation between Ava and Ravi.',outcome:'Summary · decisions · action table · open questions',code:skillDocs['meeting-summary']},
  {slug:'weekly-reporting',label:'Weekly reporting',category:'REPORTING',purpose:'Transform weekly metrics and work notes into an update people can act on.',example:'Explain fictional lead growth from 20 to 24 alongside two completed workshops.',outcome:'Metric changes · wins · blockers · upcoming priorities',code:skillDocs['weekly-reporting']}
];
export const checks = [
  ['Clear purpose','Can someone tell what this Skill does in one sentence?'],
  ['Specific instructions','Are the steps concrete enough to follow?'],
  ['Appropriate description','Will Claude know when to load this Skill?'],
  ['Concise main file','Is the main SKILL.md focused and scannable?'],
  ['Supporting references','Are extra details separated only when useful?'],
  ['Expected output','Does it define the final result and format?'],
  ['Testing and refinement','Have you tried a typical and difficult input?']
] as const;
export const faqs = [
  {q:'Is a Skill the same as a prompt?',a:'Not quite. A prompt is one instruction you give in a conversation. A Skill is a reusable folder of instructions that Claude can load when a relevant task appears.'},
  {q:'Do I need to know how to code?',a:'No for text-only Skills. A SKILL.md file is Markdown. Scripts are optional and only useful when the workflow needs deterministic execution.'},
  {q:'Where do I install a Skill?',a:'In Claude Code you can put it inside .claude/skills/<skill-name>/ for a project or ~/.claude/skills/ for yourself. Other Claude products have different availability and upload steps.'},
  {q:'Does a Skill guarantee correct answers?',a:'No. A Skill improves repeatability, but answers can still be incomplete or incorrect. Check evidence, inputs and outputs, particularly for business decisions.'},
  {q:'When is a regular prompt enough?',a:'For a one-time request, a short prompt is usually simpler. Make a Skill when you repeat a process and want the same standards and output every time.'},
  {q:'Will these work everywhere?',a:'These examples use portable name/description frontmatter and Markdown instructions. Claude Code supports the folder structure; other environments may have different limitations and packaging steps. Check the current product documentation.'}
];

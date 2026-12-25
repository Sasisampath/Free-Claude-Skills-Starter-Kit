'use client';
import {useRef,useState} from 'react';
import type {KeyboardEvent} from 'react';
import { checks, skills } from '@/data/content';
export function CopySkill({code,name}:{code:string;name:string}){
 const [status,setStatus]=useState<'idle'|'copied'|'error'>('idle');
 const timeout=useRef<ReturnType<typeof setTimeout>|null>(null);
 async function onCopy(){
  let successful=false;
  try {await navigator.clipboard.writeText(code);successful=true} catch {
   // Some in-app browsers restrict the modern Clipboard API; try a local selection fallback.
   try {const area=document.createElement('textarea');area.value=code;area.setAttribute('readonly','');area.style.position='fixed';area.style.left='-9999px';document.body.appendChild(area);area.select();successful=document.execCommand('copy');area.remove()}catch{successful=false}
  }
  setStatus(successful?'copied':'error');
  if(timeout.current)clearTimeout(timeout.current);
  timeout.current=setTimeout(()=>setStatus('idle'),2000);
 }
 const buttonText=status==='copied'?'✓ Copied':status==='error'?'Copy unavailable':'⧉ Copy SKILL.md';
 return <button className="copy-btn" type="button" onClick={onCopy} aria-label={`Copy ${name} SKILL.md`}><span aria-live="polite">{buttonText}</span></button>;
}
export function Templates(){
 const [active,setActive]=useState(0);const selected=skills[active];
 function onTabKeyDown(e:KeyboardEvent<HTMLButtonElement>,i:number){let next:number|undefined;
  if(e.key==='ArrowRight'||e.key==='ArrowDown')next=(i+1)%skills.length;
  if(e.key==='ArrowLeft'||e.key==='ArrowUp')next=(i+skills.length-1)%skills.length;
  if(e.key==='Home')next=0;
  if(e.key==='End')next=skills.length-1;
  if(next===undefined)return;
  e.preventDefault();setActive(next);
  e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
 }
 return <div className="template-workbench"><div className="template-tabs" role="tablist" aria-label="Skill templates">{skills.map((skill,i)=><button type="button" role="tab" aria-selected={active===i} aria-controls="template-detail" tabIndex={active===i?0:-1} id={`tab-${i}`} className={active===i?'selected':''} onKeyDown={e=>onTabKeyDown(e,i)} onClick={()=>setActive(i)} key={skill.slug}><span className="template-tab-index">0{i+1}</span><strong>{skill.label}</strong><span className="tab-arrow" aria-hidden>↗</span></button>)}</div><div className="template-detail" role="tabpanel" id="template-detail" tabIndex={0} aria-labelledby={`tab-${active}`}><div className="template-detail-head"><div><span className="micro">{selected.category} / EXAMPLE 0{active+1}</span><h3>{selected.label}</h3><p>{selected.purpose}</p></div><span className="ready-pill">● READY TO USE</span></div><div className="example-grid"><div><span className="micro">EXAMPLE INPUT</span><p>{selected.example}</p></div><div><span className="micro">EXPECTED OUTPUT</span><p>{selected.outcome}</p></div></div><div className="code-header"><span><span className="code-dot"/> SKILL.md</span><CopySkill name={selected.label} code={selected.code}/></div><pre className="code-box"><code>{selected.code}</code></pre><p className="template-footnote">The ZIP includes the complete version with a fictional example and additional details.</p></div></div>
}
export function Checklist(){const [done,setDone]=useState<boolean[]>(()=>checks.map(()=>false));const count=done.filter(Boolean).length;const percent=Math.round(count/checks.length*100);return <div className="check-panel"><div className="check-summary"><div><span className="micro">YOUR SKILL READINESS</span><h3>{count} <span>/ {checks.length}</span> checks complete</h3></div><span className="check-percent">{percent}%</span></div><div className="progress-track" role="progressbar" aria-label="Checklist completion" aria-valuenow={count} aria-valuemin={0} aria-valuemax={checks.length}><div className="progress-fill" style={{width:`${percent}%`}}/></div><div className="check-items">{checks.map(([title,description],i)=><label className={`check-row ${done[i]?'is-done':''}`} key={title}><input type="checkbox" checked={done[i]} onChange={e=>setDone(current=>current.map((v,j)=>i===j?e.target.checked:v))}/><span className="fake-check" aria-hidden>{done[i]?'✓':''}</span><span><strong>{title}</strong><small>{description}</small></span></label>)}</div><div className="check-bottom"><span>{count===checks.length?'Nice work. Your Skill is ready for a real-world trial.':'Your selections reset when you leave or refresh this page.'}</span><button type="button" onClick={()=>setDone(checks.map(()=>false))}>Reset checklist ↺</button></div></div>}

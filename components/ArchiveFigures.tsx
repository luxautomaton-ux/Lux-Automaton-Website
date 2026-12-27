import type { ReactNode } from 'react';
import notes from './fieldNotes.json';
import { prefixPath } from '@/lib/prefix';

type Note = (typeof notes)[keyof typeof notes];
const archive: Readonly<Record<string, Note>> = notes;
const asset = (file: string) => prefixPath('/images/lux-field-notes/' + file);
function Label({ label, n }: { label:string; n:string }) {
  return <div className="lf-line">
    <img alt="" width="21" height="22" src={asset('mark.webp')} loading="lazy" />
    <span><b>LUX</b> NEWS</span><span>{label}</span><span>{n}</span>
  </div>;
}

// Used by the archive reader and the static Lux News export.
export function figures(slug: string) {
  const d = archive[slug];
  if (!d) return [];
  const cube = d.photo === 'scene-00.webp';
  const opening = <figure className="lf-art lf-opener" key="illustration">
    <img width="828" height="462" loading="lazy" decoding="async" src={asset(d.photo)} alt={d.alt}/>
    <figcaption>
      <Label label={d.section} n="01"/>
      <div className="lf-title">{d.title}</div>
      <div className="lf-desc">AI illustration · Lux News</div>
    </figcaption>
  </figure>;
  if (d.short) return [opening];
  const steps = <figure className="lf-art lf-guide" key="guide">
    <Label label="Field notes" n="02"/>
    <div className="lf-title">{d.sub}</div>
    <div className="lf-steps">
      {d.steps.map(([name, line],i)=><div key={name}><span>{String(i+1).padStart(2,'0')}</span><div><b>{name}</b> {line}</div></div>)}
    </div>
    {cube && <img loading="lazy" src={asset('scene-01.webp')} alt="The glass cube separates into layers, showing the reveal in the storyboard."/>}
  </figure>;
  const closer = <figure className={cube?"lf-art lf-device":"lf-art lf-question"} key="question">
    <img loading="lazy" width={cube?828:320} height={cube?462:320} src={asset(cube?'scene-02.webp':d.person.toLowerCase()+'.jpg')} alt={cube?'The same cube shown on a phone and laptop.':d.person}/>
    <figcaption><Label label="Try this" n="03"/><div className="lf-question-text">{d.q}</div>
    <div className="lf-desc">{cube?'Mobile check':d.person+'  /  Lux Automaton'}</div></figcaption>
  </figure>;
  return [opening,steps,closer];
}

export function illustratedBody(slug:string, body:readonly string[], render:(text:string,index:number)=>ReactNode) {
  const art=figures(slug);
  if (!art.length) return body.map(render);
  // Replace standalone legacy plates only. Preserve prose, links, video embeds and headings.
  const rows=body.map((text,i)=>({text,i})).filter(({text})=>
    !/^!\[.*?\]\(\/images\/[^)]+\)$/.test(text.trim()) &&
    !/^<div[^>]*>\s*<img [^>]*src="\/images\/[^>]+>\s*<\/div>$/.test(text.trim()));
  const anchors=rows.filter(({text})=>!/^\s*(?:#|>|<|[-*] |\d+\.)/.test(text));
  const targets=anchors.length>=art.length?anchors:rows;
  const fractions=art.length===1?[.45]:[.21,.53,.86];
  const after=fractions.map(f=>targets[Math.floor(f*targets.length)]?.i);
  const out:ReactNode[]=[];
  rows.forEach(({text,i})=>{
    out.push(render(text,i));
    after.forEach((idx,j)=>{if(idx===i)out.push(art[j])});
  });
  return out;
}

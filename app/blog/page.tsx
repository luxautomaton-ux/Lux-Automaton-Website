"use client";

import WebsiteBanner from "@/components/WebsiteBanner";
import {useEffect, useRef, useState} from "react";
import Link from "next/link";
import {getPublishedArticles} from "@/lib/luxContent";
import {archiveArt} from "@/lib/archiveArt";
import {prefixPath} from "@/lib/prefix";
import "./edition.css";

const origin = "https://lux-emergence.luxautomaton.workers.dev";
const news = origin + "/a/";
const avatar = origin + "/open/lana-avatar.jpg";
type Story = {slug:string;title:string;sub:string;section:string;has_hero:boolean;has_video:boolean;episode?:boolean};
const key = (s:string) => s.toLowerCase().replace(/[^a-z0-9]/g,"");
const archive = getPublishedArticles().filter((a,i,list) =>
 list.findIndex(b=>b.slug===a.slug || key(b.title)===key(a.title))===i
);
const fallback: Story = {slug:"lux-emergence-intro",title:"Meet Lux Emergence: Inside Our 10-Level AI Trust Lab",sub:"How Lux Automaton tests 14 AI teammates in the open, and why honest failure is how real trust gets built.",section:"Lux Emergence",has_hero:true,has_video:false};

export default function Blog(){
 const [feed,setFeed]=useState<Story[]>([fallback]);
 const [filter,setFilter]=useState("All");
 const [term,setTerm]=useState("");
 const [offline,setOffline]=useState(false);
 useEffect(()=>{
 const ctrl=new AbortController();
 fetch(news+"search-index.json",{signal:ctrl.signal,credentials:"omit"})
 .then(r=>{if(!r.ok)throw Error();return r.json()})
 .then((data:Story[])=>{
 const seen=new Set<string>(), slugs=new Set<string>();
 const clean=data.filter(x=>{
 if(!x||!/^([a-z0-9-]{1,80})$/.test(x.slug)||typeof x.title!=="string"||typeof x.section!=="string"||typeof x.sub!=="string"||slugs.has(x.slug)||seen.has(key(x.title)))return false;
 slugs.add(x.slug);seen.add(key(x.title));return true;});
 if(!clean.length)throw Error();
 setFeed(clean);
 }).catch(()=>{if(!ctrl.signal.aborted)setOffline(true)});
 return ()=>ctrl.abort();
 },[]);
 const lead=feed[0];

 const [meta,setMeta]=useState<Record<string,string>>({});
 const [night,setNight]=useState(false);
 const [paused,setPaused]=useState(false);
 const [moving,setMoving]=useState(false);
 const preview=useRef<HTMLVideoElement>(null);
 const search=useRef<HTMLInputElement>(null);
 const latest=feed.slice(1,4);
 useEffect(()=>{
   const ctrl=new AbortController();
   for (const {slug} of feed.slice(0,4)){
     fetch(news+slug,{signal:ctrl.signal,credentials:"omit"}).then(r=>r.ok?r.text():"").then(html=>{
       const line=html.match(/<small>Published\s+<time[^>]*>([^<]+)<\/time>\s*([^<]*)<\/small>/i);
       if(line&&!ctrl.signal.aborted)setMeta(prev=>({...prev,[slug]:line[1]+" "+line[2]}));
     }).catch(()=>{});
   }
   return ()=>ctrl.abort();
 },[feed]);
 useEffect(()=>{
   const saved=localStorage.getItem("lux-blog-theme");
   if(saved==="dark")requestAnimationFrame(()=>setNight(true));
   const video=preview.current;
   if(!video||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   const io=new IntersectionObserver(entries=>{
     if(entries[0].isIntersecting){video.play().catch(()=>{});io.disconnect()}
   });
   io.observe(video);
   return ()=>io.disconnect();
 },[]);
 const titles=new Set(feed.map(x=>key(x.title)));
 const cards=[...feed.map(x=>({title:x.title,cat:x.section,url:news+x.slug,img:archiveArt(x.slug) ?? (x.has_hero?news+x.slug+".jpg":avatar),video:x.has_video,local:false})),
 ...archive.filter(a=>!titles.has(key(a.title))).map(a=>({title:a.title,cat:a.audience,url:"/blog/"+a.slug,img:archiveArt(a.slug) ?? prefixPath(a.image),video:!!a.video,local:true}))];
 const categories=["All",...Array.from(new Set(cards.map(c=>c.cat)))];
 const shown=cards.filter(c=>(filter==="All"||(filter==="Video"?c.video:filter===c.cat))&&c.title.toLowerCase().includes(term.trim().toLowerCase()));
 const ticker=feed.slice(1,13);
 function browse(cat:string,focus=false){
    setTerm("");setFilter(cat);
    document.getElementById(cat==="All"&&!focus?"edition":"stories")?.scrollIntoView();
    if(focus)search.current?.focus({preventScroll:true});
 }
 return <div id="edition" className={"lxEdition"+(night?" lxNight":"")}>
  <div className="lxMast">
   <div className="lxWidth lxTop">
    <a className="lxBrand" href={news}><img src={origin+"/open/l0.webp"} alt=""/><span>Lux News<small>AI with LANA</small></span></a>
    <nav aria-label="News sections">{["All","AI News","Lux Emergence","Beginners","Small Business","Originals","Video"].map(cat=>
     <button type="button" key={cat} aria-pressed={filter===cat} onClick={()=>browse(cat)}>{cat==="All"?"Top Stories":cat}</button>)}</nav>
    <div className="lxActions">
     <button aria-label={night?"Light mode":"Dark mode"} onClick={()=>{setNight(!night);localStorage.setItem("lux-blog-theme",night?"light":"dark")}}>
      <svg viewBox="0 0 24 24">{night?<><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></>:<path d="M20.8 14a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z"/>}</svg>
     </button>
     <button aria-label="Find a story" onClick={()=>browse("All",true)}><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></button>
    </div>
   </div>
  </div>
  <div className="lxTicker"><div className="lxWidth">
   <button disabled={!ticker.length} aria-label={paused?"Resume headlines":"Pause headlines"} onClick={()=>setPaused(!paused)}>{paused?"▶":"●"} Latest</button>
   <div><div className={paused?"lxTrack isPaused":"lxTrack"}>{[0,1].map(k=><span key={k} aria-hidden={!!k}>
    {ticker.map(t=><a key={t.slug} href={news+t.slug} tabIndex={k?-1:0}>{t.title}</a>)}
   </span>)}</div></div>
  </div></div>
  <div className="lxWidth lxBody">
   {offline&&<p>Showing the saved edition. <a href={news}>Visit Lux News for updates ↗</a></p>}
   <div className="lxFront">
    <a className="lxLead" href={news+lead.slug}>
     <img className={lead.slug==="lux-emergence-intro"?"lxLabArt":undefined} src={cards[0].img} alt="" fetchPriority="high"/>
     <div><span className="lxBadge">{lead.section}{lead.has_video?" · Video":""}</span>
      <h1>{lead.title}</h1><p>{lead.sub}</p>
      <small>By LANA{meta[lead.slug]&&"   ·   "+meta[lead.slug]}</small>
     </div>
    </a>
    <aside className="lxRail">
     <div>Latest Briefings <a href="#stories">More →</a></div>
     {latest.map((s,i)=><a key={s.slug} href={news+s.slug}>
      <strong>0{i+1}</strong><img src={cards[i+1].img} alt=""/>
      <div><small>{s.section}</small><b>{s.title}</b>{meta[s.slug]&&<span>{meta[s.slug]}</span>}</div>
     </a>)}
     {offline&&<p>Browse the article archive below.</p>}
    </aside>
   </div>
   <WebsiteBanner placement="site-blog" />
   <section className="lxOriginals">
    <video ref={preview} muted loop playsInline preload="none" poster={news+"shark-bytes-ep3.jpg"} src={prefixPath("/videos/lux-originals-loop-9.mp4")} aria-hidden="true" onPlaying={()=>setMoving(true)} onPause={()=>setMoving(false)} />
    <div><span className="lxBadge">Now streaming</span><h2>Lux Originals</h2><p>Watch the latest episodes of Brother in AI, The Hood Nurse, Shark Bytes and more.</p></div>
    <div className="lxActions"><button aria-label={moving?"Pause preview":"Play preview"} onClick={()=>{const v=preview.current;if(v){if(v.paused)v.play().catch(()=>{});else v.pause()}}}>{moving?"Ⅱ":"▶"}</button><Link href="/lux-tv#originals">All Originals →</Link></div>
   </section>
   <section id="stories" className="lxShelf">
    <div className="lxTools"><h2>{filter==="All"?"More from Lux News":filter}</h2>
     <input ref={search} type="search" aria-label="Search stories" placeholder="Search stories" value={term} onChange={e=>setTerm(e.target.value)}/>
     <select aria-label="Section" value={filter} onChange={e=>setFilter(e.target.value)}>{[...new Set([...categories,"Video"])].map(c=><option key={c} value={c}>{c==="All"?"All sections":c}</option>)}</select>
    </div>
    <div className="lxCards">{shown.filter(c=>term||filter!=="All"||c.url!==news+lead.slug).map(c=>{
     const inner=<><img src={c.img} alt="" loading="lazy"/><div><small>{c.cat}{c.video?" · Video":""}</small><h3>{c.title}</h3></div></>;
     return c.local?<Link key={c.url} href={c.url}>{inner}</Link>:<a key={c.url} href={c.url}>{inner}</a>
    })}</div>
    {!shown.length&&<p>No stories found. <button onClick={()=>browse("All",true)}>Clear filters</button></p>}
    <Link href="/community" className="lxOpen">Join the Lux community →</Link>
   </section>
  </div>
 </div>
}

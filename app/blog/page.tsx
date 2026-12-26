"use client";

import {useEffect, useState} from "react";
import Link from "next/link";
import {getPublishedArticles} from "@/lib/luxContent";
import {prefixPath} from "@/lib/prefix";
import "./edition.css";

const origin = "https://lux-emergence.luxautomaton.workers.dev";
const news = origin + "/a/";
const avatar = origin + "/open/lana-avatar.jpg";
type Story = {slug:string;title:string;sub:string;section:string;has_hero:boolean;has_video:boolean};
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
 const [meta,setMeta]=useState({slug:"",text:""});
 useEffect(()=>{
 const ctrl=new AbortController();
 fetch(news+lead.slug,{signal:ctrl.signal,credentials:"omit"}).then(r=>r.text()).then(html=>{
 const doc=new DOMParser().parseFromString(html,"text/html");
 setMeta({slug:lead.slug,text:doc.querySelector(".by small")?.textContent||""});
 }).catch(()=>{});
 return ()=>ctrl.abort();
 },[lead.slug]);
 const titles=new Set(feed.map(x=>key(x.title)));
 const cards=[...feed.map(x=>({title:x.title,cat:x.section,url:news+x.slug,img:x.has_hero?news+x.slug+".jpg":avatar,video:x.has_video,local:false})),
 ...archive.filter(a=>!titles.has(key(a.title))).map(a=>({title:a.title,cat:a.audience,url:"/blog/"+a.slug,img:prefixPath(a.image),video:!!a.video,local:true}))];
 const categories=["All",...Array.from(new Set(cards.map(c=>c.cat)))];
 const shown=cards.filter(c=>(filter==="All"||filter===c.cat)&&c.title.toLowerCase().includes(term.trim().toLowerCase()));
 return <div className="lxEdition">
 <div className="lxBar"><a href={news}><img src={avatar} alt=""/>Lux News</a><a href="#stories">Browse stories ↓</a></div>
 <article className="lxPaper">
 <p className="lxLabel">AI with LANA · {lead.section}</p>
 <h1><a href={news+lead.slug}>{lead.title}</a></h1>
 <p className="lxDeck">{lead.sub}</p>
 <div className="lxBy"><img src={avatar} alt="LANA"/><div><b>LANA · Lux Automaton</b><small>Editor-in-Chief at Lux News{meta.slug===lead.slug&&meta.text?" · "+meta.text:""}</small></div></div>
 <a href={news+lead.slug} aria-label={"Read "+lead.title}>{lead.has_hero&&<img className="lxCover" src={news+lead.slug+".jpg?v=le26r2"} alt=""/>}</a>
 <a className="lxOpen" href={news+lead.slug}>{lead.has_video?"Watch and read":"Read the full story"} →</a>
 </article>
 <section id="stories" className="lxShelf">
 <h2>More from Lux News</h2>
 <div className="lxTools"><input type="search" aria-label="Search stories" placeholder="Search stories" value={term} onChange={e=>setTerm(e.target.value)}/><select aria-label="Section" value={filter} onChange={e=>setFilter(e.target.value)}>{categories.map(c=><option key={c} value={c}>{c==="All"?"All sections":c}</option>)}</select></div>
 {offline&&<p>Showing the saved edition. <a href={news}>Visit Lux News for updates ↗</a></p>}
 <div className="lxCards">{shown.filter(c=>term||filter!=="All"||c.url!==news+lead.slug).map(c=>{
 const inner=<><img src={c.img} alt="" loading="lazy"/><div><small>{c.cat}{c.video?" · Video":""}</small><h3>{c.title}</h3></div></>;
 return c.local?<Link key={c.url} href={c.url}>{inner}</Link>:<a key={c.url} href={c.url}>{inner}</a>
 })}</div>
 {!shown.length&&<p>No stories found. <button onClick={()=>{setFilter("All");setTerm("")}}>Clear filters</button></p>}
 <Link href="/community" className="lxOpen">Join the Lux community →</Link>
 </section></div>
}

import styles from "./lana.module.css";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { LockKeyhole, Database, Monitor, ShieldCheck, Usb, Workflow } from "lucide-react";
import { prefixPath } from "@/lib/prefix";
import { seoCanonical } from "@/lib/seoCanonical";

export const metadata: Metadata = {
  alternates: { canonical: seoCanonical("products") },
  title: "Products — Lux Automaton",
  description: "Explore Lux Business Shield, Lux Workstations, LANA Live for Mac, Lux Mail, Lux Commander for Mac and Windows, the Lux Agent workspace, portable USB companion, packs, automation, verification, training, and connected Lux systems.",
};

const catalog = [
  {
    name: "LANA Live",
    line: "Your Mac menu bar assistant.",
    copy: "Ask by voice, read Lux News, check traffic and weather, or chat with a local AI model.",
    image: "/images/product-exact/lana-live-box.webp",
    href: "#lana-live-overview",
    tags: ["Voice", "Maps", "Local AI"],
  },
  {
    name: "Lux Mail",
    line: "Every inbox. One command.",
    copy: "Explore the intelligent email workspace for organizing messages, preparing AI-assisted drafts, and tracking follow-ups.",
    image: "/images/product-exact/lux-mail-box.webp",
    href: "https://lux-mail-customer.pages.dev/",
    tags: ["Inbox", "AI Drafts", "Follow-Up"],
  },
  {
    name: "Lux Commander",
    line: "Connect AI to your computers.",
    copy: "Pair a Mac or PC, choose what AI can edit, and see each request in one dashboard.",
    image: "/images/product-exact/lux-commander-box.webp",
    href: "#lux-commander",
    tags: ["Mac", "Windows", "AI Tools"],
  },
  {
    name: "Lux Workstations",
    line: "Give your AI a computer.",
    copy: "Try six virtual desks, follow a simulated task and take control in your browser.",
    image: "/images/product-exact/lux-workstations-box.webp",
    href: "#workstations-overview",
    tags: ["AI agents", "Browser", "Offline demo"],
  },
  {
    name: "Lux Business Shield",
    line: "Know what needs your attention.",
    copy: "Review your website, ask LANA about a finding and share a clear action plan with your team.",
    image: "/images/product-exact/lux-business-shield-box.webp",
    href: "#business-shield-overview",
    tags: ["Security", "Reports", "LANA"],
  },
  {
    name: "Lux Agent Desktop",
    line: "Your full AI workspace.",
    copy: "LANA, your AI team, files, workflows, tools, approvals, and business context in one command center.",
    image: "/images/product-exact/agent-desktop.webp",
    href: "/products/lux-agent",
    tags: ["AI Team", "Workflows", "Private Control"],
  },
  {
    name: "Lux Agent USB",
    line: "Your AI team on the go.",
    copy: "A portable travel companion for selected tools, files, agents, and business context on compatible computers.",
    image: "/images/product-exact/agent-usb.webp",
    href: "/products/lux-agent-usb",
    tags: ["Portable", "Private", "Travel Ready"],
  },
  {
    name: "Memory Packs",
    line: "Remember more. Do more.",
    copy: "Give Lux Agent structured context, preferences, operating knowledge, and continuity across the work.",
    image: "/images/product-exact/memory-packs.webp",
    href: "/products/lux-agent",
    tags: ["Context", "Knowledge", "Continuity"],
  },
  {
    name: "Success Packs",
    line: "Templates. Tools. Real results.",
    copy: "Role and industry playbooks, workflows, prompts, resources, and training that make the system useful faster.",
    image: "/images/product-exact/success-packs.webp",
    href: "/products/success-packs",
    tags: ["Playbooks", "Templates", "Training"],
  },
  {
    name: "Lux Flow",
    line: "Build. Connect. Automate.",
    copy: "Design visible workflows, approvals, handoffs, and run history across the work your business repeats.",
    image: "/images/product-exact/flow.webp",
    href: "/services#automation",
    tags: ["Workflows", "Approvals", "Automation"],
  },
  {
    name: "Lux Verify",
    line: "Audit. Verify. Trust.",
    copy: "Evidence-backed testing, readiness checks, QA, remediation loops, and clear proof before work is called done.",
    image: "/images/product-exact/verify.webp",
    href: "/services#verify",
    tags: ["QA", "Evidence", "Readiness"],
  },
  {
    name: "Lux WarmConnect",
    line: "Know the connection. Start the conversation.",
    copy: "Relationship intelligence and outreach support for finding the right people and managing meaningful follow-up.",
    image: "/images/product-exact/warmconnect.webp",
    href: "/contact",
    tags: ["Relationships", "Outreach", "Follow-Up"],
  },
  {
    name: "AI Toolkit Club",
    line: "Learn. Build. Launch.",
    copy: "Reusable tools, templates, guides, and practical resources for founders and teams building with AI.",
    image: "/images/product-exact/toolkit.webp",
    href: "/workshops",
    tags: ["Tools", "Templates", "Learning"],
  },
  {
    name: "Lux AI Kids",
    line: "Learn AI. Build tomorrow.",
    copy: "A creative AI learning environment for kids, parents, teachers, schools, and communities.",
    image: "/images/product-exact/ai-kids.webp",
    href: "/lux-ai-kids",
    tags: ["Learning", "Creativity", "Future Skills"],
  },
  {
    name: "Business Launch OS",
    line: "Start smart. Build right.",
    copy: "A guided operating system for company setup, governance, records, approvals, deadlines, and founder visibility.",
    image: "/images/product-exact/business-launch.webp",
    href: "/solutions/lux-business-launch-os",
    tags: ["Formation", "Governance", "Records"],
  },
];

const platform = [
  ["LANA", "The executive intelligence layer that helps coordinate the customer experience."],
  ["Agent Builder", "Create governed agents with purpose, skills, memory, permissions, and clear boundaries."],
  ["Lux Connect", "Connect people, systems, and collaboration around the same operating environment."],
  ["Lux Voice", "Voice-first assistance and communication experiences across the Lux ecosystem."],
  ["Lux Messages", "AI-assisted communication with owner control and structured follow-up."],
  ["Lux World", "Map, monitor, and operate travel, places, routes, and real-world business context."],
];

export default function ProductsPage() {
  return (
    <div className="lux26-products">
      <section className="lux26-products-hero lux26-products-hero-video" aria-label="Lux Automaton product ecosystem">
        <video
          className="lux26-products-banner-film"
          autoPlay
          muted
          loop
          playsInline
          poster={prefixPath("/images/lux-products-banner-poster.jpg")}
        >
          <source src={prefixPath("/videos/web/lux-products-banner.mp4")} type="video/mp4" />
        </video>
      </section>

      <section className="lux26-catalog-shell">
        <div className="lux26-site-width">
          <h1 className="catalog-title">Lux Automaton products</h1>
          <div className="lux26-filter-strip" aria-label="Product categories">
            {["All Products","AI Workspace","Automation","Memory","Training","Communication","Portable"].map((label,index)=>
              <span className={index===0?"active":""} key={label}>{label}</span>
            )}
          </div>

          <div className="lux26-catalog-grid" id="lana-live" style={{ scrollMarginTop: 110 }}>
            {catalog.map((item)=>(
              <Link href={item.href} className="lux26-catalog-card" id={item.name === "LANA Live" ? undefined : item.name.toLowerCase().replaceAll(" ", "-")} key={item.name} target={item.name === "Lux Mail" ? "_top" : undefined}>
                <div className="lux26-catalog-media" style={{ display: "block" }}>
                  <Image src={prefixPath(item.image)} alt={item.name + " product package"} width={900} height={1100} style={{ width: "100%", height: "100%", objectFit: "contain" }} unoptimized />
                </div>
                <h2>{item.name}</h2>
                <strong>{item.line}</strong>
                <p>{item.copy}</p>
                <div className="lux26-tag-row">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
                <b>{item.name === "Lux Mail" ? "Visit Lux Mail" : item.name === "Lux WarmConnect" ? "Ask about WarmConnect" : item.name === "Memory Packs" ? "Explore Lux Agent" : "Learn More"} →</b>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="lux26-site-width">
          <section className={styles.spotlight} id="workstations-overview" style={{ marginTop: 32 }} aria-labelledby="workstations-title">
            <div className={styles.photo} style={{ background: "#060606" }}>
              <Image src={prefixPath("/images/product-exact/workstations-preview.webp")} width={1366} height={880}
                alt="The Lux Workstations demo showing six desks from Assistant to Review" style={{objectFit:"contain", objectPosition:"center"}} unoptimized />
            </div>
            <div className={styles.copy}>
              <span>FREE INTERACTIVE DEMO</span>
              <h2 id="workstations-title" style={{fontSize:"clamp(26px, 3.6vw, 52px)"}}>Lux <em>Workstations</em></h2>
              <p>Give each AI agent a desk of its own. See what that feels like in a browser demo with six simulated Linux desktops.</p>
              <ul>
                <li><strong>Pick a desk.</strong> Open Research, Development or another workspace and follow a sample task.</li>
                <li><strong>Step in.</strong> Try the controls and see how you can take over a session.</li>
                <li><strong>Explore Lux Connect.</strong> Browse 202 entries and try a local text export without signing into an account.</li>
              </ul>
              <a href="https://lux-workstations.luxautomaton.workers.dev/" target="_top"><Monitor size={17} aria-hidden="true" /> Explore Workstations</a>{" "}
              <a href="https://lux-workstations.luxautomaton.workers.dev/download" target="_top">Get the offline demo</a>
              <small>The demo simulates computer use. It does not provision a cloud computer or connect a live agent.</small>
            </div>
          </section>
          <section className={styles.spotlight} id="business-shield-overview" aria-labelledby="business-shield-title">
            <div className={styles.photo} style={{ background: "#080b10" }}>
              <Image src={prefixPath("/images/product-exact/lux-business-shield-dashboard.webp")} width={1600} height={1000}
                alt="LANA Chat beside a 3D diagram of a laptop, website, cloud and agent guard" style={{ objectFit: "contain", objectPosition: "center" }} unoptimized />
            </div>
            <div className={styles.copy} style={{ minWidth: 0 }}>
              <span style={{ color: "#ffdc66" }}>SECURITY FOR SMALL BUSINESSES</span>
              <h2 id="business-shield-title" style={{ fontSize: "clamp(28px, 3.5vw, 50px)" }}>Lux Business <em style={{ color: "#ffdc66" }}>Shield</em></h2>
              <p>When a website check raises a question, LANA explains what a customer might notice and who can help you fix it.</p>
              <ul>
                <li><strong>Start with a report.</strong> Open the sample or review a public page you manage. Save a five-page PDF for your team.</li>
                <li><strong>Ask LANA.</strong> Find out why a result matters, who should act and how to check the change afterward.</li>
                <li><strong>Follow live activity.</strong> Switch between a world map and a 3D globe to see recent scans and malware deliveries recorded by public sensors.</li>
              </ul>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <a href="https://lux-business-shield.luxautomaton.workers.dev/" target="_top"><ShieldCheck size={17} aria-hidden="true" /> Explore Shield</a>
                <a href="https://lux-business-shield.luxautomaton.workers.dev/download" target="_top">Download the demo</a>
              </div>
              <small>Public reports can lag by several minutes. Use your own alerts to check whether an event affected your business.</small>
            </div>
          </section>
          <section className={styles.spotlight} id="lana-live-overview" style={{ marginTop: 32 }} aria-labelledby="lana-title">
            <div className={styles.photo}>
              <Image src={prefixPath("/images/product-exact/lana-live.webp")} width={1672} height={941}
                alt="LANA at the microphone in the Lux Automaton studio" unoptimized />
            </div>
            <div className={styles.copy}>
              <span>MAC PREVIEW · INTEL &amp; APPLE SILICON</span>
              <h2 id="lana-title">LANA <em>Live</em></h2>
              <p>Your personal assistant in the Mac menu bar. Type a request or say “Open Lux News” to read headlines in the Preview window without leaving your work.</p>
              <ul>
                <li><strong>Plan your day.</strong> Write down a priority, start a 25-minute focus timer or preview a text file.</li>
                <li><strong>Check before you go.</strong> Open local forecasts, traffic cameras and maps. Catch up on sports and Lux News.</li>
                <li><strong>Chat on your Mac.</strong> The scanner checks memory, storage and chip type. Terminal suggests a model and asks before installing Ollama or downloading the model.</li>
              </ul>
              <a href="https://lana-live.pages.dev/access"><LockKeyhole size={17} aria-hidden="true" /> Access LANA Live</a>
              <small>Password required · Optional local chat needs macOS 14 or later. News, weather and maps use the internet.</small>
            </div>
          </section>
          <section className={styles.spotlight} id="lux-mail-overview" aria-labelledby="lux-mail-title">
            <div className={styles.photo} style={{ background: "#080b18" }}>
              <Image src={prefixPath("/images/product-exact/lux-mail-preview.jpg")} width={1200} height={630}
                alt="LANA introduces Lux Mail with the neon mail icon and the headline Every inbox. One command." unoptimized />
            </div>
            <div className={styles.copy}>
              <span>WEB PREVIEW</span>
              <h2 id="lux-mail-title">Lux <em>Mail</em></h2>
              <p>Every inbox. One command. Explore an intelligent email workspace built around clearer communication and owner control.</p>
              <ul>
                <li><strong>Organize your inbox.</strong> Explore a unified view of messages.</li>
                <li><strong>Prepare replies.</strong> See how AI-assisted drafts can support your daily communication.</li>
                <li><strong>Track follow-ups.</strong> Discover tools for staying on top of conversations.</li>
              </ul>
              <a href="https://lux-mail-customer.pages.dev/" target="_top">Visit Lux Mail</a>
              <small>Customer website preview · Live mailbox connection and account onboarding are not yet available.</small>
            </div>
          </section>
          <section className={styles.spotlight} id="lux-commander" aria-labelledby="commander-title">
            <div className={styles.photo}>
              <Image src={prefixPath("/images/product-exact/lux-commander-studio.webp")} width={1560} height={878}
                alt="A laptop and compact desktop beside a window overlooking the city at night" unoptimized />
            </div>
            <div className={styles.copy}>
              <span>PRIVATE PREVIEW · MAC &amp; WINDOWS</span>
              <h2 id="commander-title">Lux <em>Commander</em></h2>
              <p>Ask your AI assistant to find a draft on your Mac or update a project file on your PC. Lux Commander connects the computers you choose to tools like ChatGPT and Claude.</p>
              <ul>
                <li><strong>Connect two computers.</strong> Select Add device, then enter the dashboard address and a one-time code on each computer.</li>
                <li><strong>Choose what AI can change.</strong> Start with read-only access or allow routine edits in Lux Workspace. Replacing or deleting a file needs approval.</li>
                <li><strong>Stay in control.</strong> Check which devices are online, review activity and revoke access from the dashboard.</li>
              </ul>
              <a href="https://lux-commander.luxautomaton.workers.dev/access"><LockKeyhole size={17} aria-hidden="true" /> Access Lux Commander</a>
              <small>Preview password required · Account setup is by invitation. Windows testing is in progress.</small>
            </div>
          </section>
      </div>

      <section className="lux26-product-platform">
        <div className="lux26-site-width">
          <header className="lux26-section-heading">
            <span>THE DEEPER PLATFORM</span>
            <h2>One front door.<br /><em>More capability behind it.</em></h2>
            <p>
              Not every capability needs to become a competing storefront. These systems strengthen the
              Lux Agent experience and are surfaced where they make sense.
            </p>
          </header>
          <div className="lux26-platform-grid">
            {platform.map(([name,copy],index)=>(
              <article key={name}>
                <span>{String(index+1).padStart(2,"0")}</span>
                <h3>{name}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lux26-benefit-bar">
        <div className="lux26-site-width">
          <div><Monitor size={34}/><span><strong>Desktop Home Base</strong><small>The full Lux Agent experience.</small></span></div>
          <div><Usb size={34}/><span><strong>Portable Companion</strong><small>Take the essentials with you.</small></span></div>
          <div><Workflow size={34}/><span><strong>Connected Workflows</strong><small>Automate with visibility.</small></span></div>
          <div><Database size={34}/><span><strong>Business Memory</strong><small>Keep context useful.</small></span></div>
          <div><ShieldCheck size={34}/><span><strong>Human Control</strong><small>Approvals stay visible.</small></span></div>
        </div>
      </section>
    </div>
  );
}

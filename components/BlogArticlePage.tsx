import { Fragment } from "react";
import WebsiteBanner from "@/components/WebsiteBanner";
import { illustratedBody } from "./ArchiveFigures";
import "./archive-figures.css";
import Image from "next/image";
import Link from "next/link";
import type { BlogArticle } from "@/lib/luxContent";
import { archiveArt } from "@/lib/archiveArt";
import { prefixPath } from "@/lib/prefix";
import SocialShare from "@/components/SocialShare";

function ArticleParagraph({ paragraph, index }: { paragraph: string; index: number }) {
  const trimmed = paragraph.trim();
  const imageMatch = trimmed.match(/^!\[(.*?)\]\((.*?)\)$/);

  if (imageMatch) {
    const [, alt, source] = imageMatch;
    return (
      <figure key={index} className="article-inline-figure">
        <div className="article-inline-media">
          <Image src={prefixPath(source)} alt={alt || "Article illustration"} fill sizes="(max-width: 900px) 100vw, 860px" />
        </div>
        {alt && <figcaption>{alt}</figcaption>}
      </figure>
    );
  }

  if (trimmed.startsWith("## ")) {
    return <h2 key={index} className="blog-detail-heading">{trimmed.slice(3)}</h2>;
  }

  if (trimmed.startsWith("### ")) {
    return <h3 key={index} className="blog-detail-subheading">{trimmed.slice(4)}</h3>;
  }

  if (trimmed.startsWith("> ")) {
    return <blockquote key={index} className="blog-detail-quote">{trimmed.slice(2)}</blockquote>;
  }

  if (trimmed.startsWith("<")) {
    const formattedHtml = paragraph
      .replaceAll('src="/images/', `src="${prefixPath("/images/")}`)
      .replaceAll('src="/videos/', `src="${prefixPath("/videos/")}`)
      .replaceAll('href="/documents/', `href="${prefixPath("/documents/")}`);
    return <div key={index} className="blog-detail-rich-block" dangerouslySetInnerHTML={{ __html: formattedHtml }} />;
  }

  const formattedHtml = paragraph
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>')
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replaceAll('src="/images/', `src="${prefixPath("/images/")}`)
    .replaceAll('src="/videos/', `src="${prefixPath("/videos/")}`)
    .replaceAll('href="/documents/', `href="${prefixPath("/documents/")}`)
    .replaceAll('href="/kids-', `href="${prefixPath("/kids-")}`);

  return <p key={index} className="blog-detail-paragraph" dangerouslySetInnerHTML={{ __html: formattedHtml }} />;
}

export default function BlogArticlePage({ article }: { article: BlogArticle }) {
  const art = archiveArt(article.slug);
  // Keep the end slot on every story. Add a second placement only where
  // there is enough prose between ads, away from the archive illustrations.
  const prose = article.body.map((text, index) => ({text:text.trim(), index}))
    .filter(({text}) => text && !/^(?:#|>|<|!\[|[-*] |\d+\.)/.test(text));
  const cut = Math.floor(prose.length * 0.36);
  const mid = cut >= 2 &&
    prose.slice(cut).map(row=>row.text).join(" ").split(/\s+/).length >= 140
    ? prose[cut].index : -1;
  const deck = article.deck.replace(/^# +/, "").trim();
  return (
    <main className="blog-detail-world">
      {art ? (
        <header className="blog-detail-hero-copy" style={{ paddingBottom: 0, paddingTop: "clamp(7rem,9vw,9rem)" }}>
          <Link href="/blog" className="blog-detail-back">← Lux News / All stories</Link>
          <p>{article.audience} · {article.category}</p>
          <h1 style={{fontSize: "clamp(2.15rem,4.4vw,4.25rem)", lineHeight:1.08, overflowWrap:"anywhere", textWrap:"balance"}}>{article.title}</h1>
          {deck && deck !== article.title && <strong>{deck}</strong>}
          <div className="blog-detail-meta"><span>{article.date}</span><span>{article.readTime}</span>
            {article.video && <a href="#watch" style={{color:"#77ecda"}}>Watch video ↓</a>}
          </div>
          {!article.video && <img src={art} width={1600} height={900} alt="" style={{display:"block",width:"100%",height:"auto",borderRadius:16,marginTop:32}} />}
        </header>
      ) : (
      <section className="blog-detail-hero">
        <div className="blog-detail-hero-media">
          <Image src={prefixPath(article.image)} alt={article.title} fill priority sizes="100vw" />
        </div>
        <div className="blog-detail-hero-overlay" />
        <div className="blog-detail-hero-copy">
          <Link href="/blog" className="blog-detail-back">← All stories</Link>
          <p>{article.audience} · {article.category}</p>
          <h1>{article.title}</h1>
          <strong>{article.deck}</strong>
          <div className="blog-detail-meta"><span>{article.date}</span><span>{article.readTime}</span></div>
        </div>
      </section>

      )}
      <section className="blog-detail-shell">
        <aside className="blog-detail-sidebar">
          <p>In this story</p>
          {article.takeaways.map((takeaway, index) => <span key={takeaway}><b>{String(index + 1).padStart(2, "0")}</b>{art ? takeaway.replace(/^\d+\s*—\s*/, "") : takeaway}</span>)}
          {article.plannerUrl && <a href={prefixPath(article.plannerUrl)} target="_blank" rel="noreferrer">Download the free guide ↓</a>}
          <SocialShare title={article.title} text={article.deck} />
        </aside>

        <article className="blog-detail-article" style={art ? {overflowWrap:"anywhere"} : undefined}>
          {article.video && (
            <figure style={{ margin: "0 0 32px", scrollMarginTop: 110 }} id="watch">
              <video aria-label={article.title} controls playsInline preload="metadata"
                poster={art ?? prefixPath(article.image)} src={prefixPath(article.video)}
                style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "contain", background: "#000", borderRadius: 16 }} />
              <figcaption style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, paddingTop: 12 }}>
                <Link href="/lux-tv">Explore Lux TV →</Link>
                <a href={prefixPath(article.video)} target="_blank" rel="noopener">Open video ↗</a>
              </figcaption>
            </figure>
          )}
          {article.plannerUrl && (
            <div className="blog-detail-resource">
              <span>Free activity or planner</span>
              <h2>Keep learning with the companion guide.</h2>
              <p>Open this simple resource in a new tab, then use it at your own pace.</p>
              <a href={prefixPath(article.plannerUrl)} target="_blank" rel="noreferrer">Open the free guide →</a>
            </div>
          )}
          {illustratedBody(article.slug, article.body, (paragraph, index) => {
            if (art && index === 0 && paragraph === "# " + article.title) return null;
            return <Fragment key={article.slug + "-" + index}>
              {index === mid && <WebsiteBanner placement="site-article" slug={article.slug} />}
              <ArticleParagraph paragraph={paragraph} index={index} />
            </Fragment>;
          })}
          <WebsiteBanner placement="site-end" slug={article.slug} />
        </article>
      </section>
    </main>
  );
}

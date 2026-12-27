import { prefixPath } from "@/lib/prefix";

// Only the original archive has numbered covers. The live feed supplies new releases.
const covers: Readonly<Record<string,string>> = {
  "how-local-ai-models-help-small-businesses-create-content-without-anoth": "lux-how-local-ai-models-help-small-bus",
  "community-first-ai-company": "lux-community-first-ai-company",
  "the-coolest-ai-careers-may-not-have-names-yet": "lux-the-coolest-ai-careers-may-not-hav",
  "lux-coder-founder-build-loop": "lux-lux-coder-founder-build-loop",
  "success-packs-productized-services": "lux-success-packs-productized-services",
  "five-ai-video-projects-kids-can-make-this-month": "lux-five-ai-video-projects-kids-can-ma",
  "why-offline-ready-ai-still-matters": "lux-why-offline-ready-ai-still-matters",
  "the-first-automation-map-every-small-business-should-draw": "lux-the-first-automation-map-every-sma",
  "safe-ai-learning-starts-with-better-questions": "lux-safe-ai-learning-starts-with-bette",
  "the-lana-weekly-turning-ideas-into-a-community-rhythm": "lux-the-lana-weekly-turning-ideas-into",
  "private-ai-business-os": "lux-private-ai-business-os",
  "asa-lana-the-story-remembers-ep1": "lux-asa-lana-the-story-remembers-ep1",
  "dr-dooleys-smart-health-adventure": "lux-dr-dooleys-smart-health-adventure",
  "dr-dooleys-smart-health-lab-episode-2": "lux-dr-dooleys-smart-health-lab-episod",
  "google-gemini-updates-small-business-actually-use": "lux-google-gemini-updates-small-busine",
  "lux-agent-usb-your-ai-assistant-anywhere": "lux-lux-agent-usb-your-ai-assistant-an",
  "adhd-friendly-ai-put-the-next-action-first": "lux-adhd-friendly-ai-put-the-next-acti",
  "new-ollama-update-local-ai-moves-from-models-to-real-work": "lux-new-ollama-update-local-ai-moves-f",
  "asa-lana-ep2-give-the-story-a-memory": "lux-asa-lana-ep2-give-the-story-a-memo",
  "10-chatgpt-power-words-better-answers-better-lenses": "lux-10-chatgpt-power-words-better-answ",
  "top-5-github-apps-to-watch-this-week": "lux-top-5-github-apps-to-watch-this-we",
  "asa-lana-ep3-asa-must-stay-asa": "lux-asa-lana-ep3-asa-must-stay-asa",
  "asa-lana-ep4-building-the-story-bible-core": "lux-asa-lana-ep4-building-the-story-bi",
  "asa-lana-ep5-when-the-story-learns-to-see": "lux-asa-lana-ep5-when-the-story-learns",
  "how-codex-can-direct-an-ai-explainer-video-factory": "lux-how-codex-can-direct-an-ai-explain",
  "laguna-s2-1-long-horizon-coding-model": "lux-laguna-s2-1-long-horizon-coding-mo",
  "five-github-apps-worth-watching-july-29-2026": "lux-five-github-apps-worth-watching-ju",
  "claude-design-higgsfield-build-premium-ai-websites": "lux-claude-design-higgsfield-build-pre",
  "claude-design-3d-scrolling-animations": "lux-claude-design-3d-scrolling-animati",
  "asa-lana-ep8-the-story-remembers": "lux-asa-lana-ep8-the-story-remembers"
};
const published = new Set(Object.values(covers));
export function archiveArt(slug:string) {
  const name = Object.prototype.hasOwnProperty.call(covers, slug) ? covers[slug] : slug;
  return published.has(name) ? prefixPath("/images/lux-archive/" + name + ".jpg") : undefined;
}

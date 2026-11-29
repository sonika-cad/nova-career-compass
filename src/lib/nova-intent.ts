import { CAREER_TRACKS, type CareerTrack } from "@/data/careers";

export interface NovaDiscoveryResult {
  mode: "discovery";
  novaMessage: string;
  recommendedTracks: CareerTrack[];
  detectedInterestNote: string;
}

export interface NovaBlueprintResult {
  mode: "blueprint";
  novaMessage: string;
  track: CareerTrack;
  detectedStrengthIds: string[];
}

export type NovaIntentResult = NovaDiscoveryResult | NovaBlueprintResult;

const CONFUSION_SIGNALS = [
  "confused",
  "don't know",
  "dont know",
  "not sure",
  "unsure",
  "lost",
  "stuck",
  "help me choose",
  "which career",
  "what career",
  "explore",
  "compare",
  "options",
  "no idea",
  "between",
  "or",
];

function findMentionedTracks(normalized: string): CareerTrack[] {
  const scored = CAREER_TRACKS.map((track) => {
    let score = 0;
    if (normalized.includes(track.title.toLowerCase())) score += 5;
    for (const kw of track.keywords) {
      if (normalized.includes(kw)) {
        score += kw.includes(" ") ? 3 : 2;
      }
    }
    return { track, score };
  }).filter((entry) => entry.score > 0);

  scored.sort((a, b) => b.score - a.score);
  return scored.map((entry) => entry.track);
}

function detectMentionedSkills(normalized: string, track: CareerTrack): string[] {
  const detected = new Set<string>(
    track.skills.filter((s) => s.defaultHave).map((s) => s.id),
  );

  const skillHints: Record<string, string[]> = {
    "da-sql": ["sql", "postgres", "mysql"],
    "da-bi": ["tableau", "power bi", "powerbi"],
    "da-python": ["python", "pandas"],
    "da-excel": ["excel", "sheets", "spreadsheet"],
    "wd-js": ["javascript", "typescript", "js", "ts"],
    "wd-react": ["react", "next", "frontend"],
    "wd-git": ["git", "github"],
    "wd-api": ["api", "node", "backend", "database"],
    "ux-figma": ["figma", "sketch", "xd"],
    "ux-research": ["interview", "research", "wireframe"],
    "ux-systems": ["design system", "accessibility"],
    "pm-metrics": ["metrics", "analytics", "funnel"],
    "ai-ml": ["scikit", "sklearn", "machine learning"],
    "ai-dl": ["pytorch", "tensorflow", "deep learning"],
    "ai-llm": ["llm", "rag", "prompt", "openai"],
  };

  for (const skill of track.skills) {
    const hints = skillHints[skill.id];
    if (hints?.some((h) => normalized.includes(h))) {
      detected.add(skill.id);
    }
  }
  return Array.from(detected);
}

export function analyzeCareerIntent(rawInput: string): NovaIntentResult {
  const normalized = rawInput.trim().toLowerCase();
  const mentionedTracks = findMentionedTracks(normalized);
  const hasConfusion = CONFUSION_SIGNALS.some((signal) => normalized.includes(signal));

  // Specific goal: user named one clear track and isn't explicitly asking to compare/choose between multiple
  const topTrack = mentionedTracks[0];
  if (topTrack && mentionedTracks.length === 1 && !hasConfusion) {
    const detectedStrengthIds = detectMentionedSkills(normalized, topTrack);
    return {
      mode: "blueprint",
      track: topTrack,
      detectedStrengthIds,
      novaMessage: `Love that clarity! Becoming a ${topTrack.title} is a super achievable goal. I've opened your A-to-Z Blueprint below — complete with a Day in the Life reality check, your Skill Gap map, and a flexible weekly timetable you can actually stick to.`,
    };
  }

  // If user mentions a clear career goal phrase like "I want to become a ..." even with "or" elsewhere
  const goalPhrases = ["want to become", "want to be", "aiming for", "roadmap for", "blueprint for", "become a"];
  if (topTrack && goalPhrases.some((p) => normalized.includes(p))) {
    const detectedStrengthIds = detectMentionedSkills(normalized, topTrack);
    return {
      mode: "blueprint",
      track: topTrack,
      detectedStrengthIds,
      novaMessage: `You've got a clear target — ${topTrack.title}! I built your full A-to-Z Blueprint right below so you can see what the day-to-day feels like, spot your exact skill gaps, and start checking off your weekly plan.`,
    };
  }

  // Discovery mode: pick 3 best-tailored tracks
  const recommended: CareerTrack[] = [];
  for (const track of mentionedTracks) {
    if (recommended.length < 3) recommended.push(track);
  }

  // Add interest-based tailoring if fewer than 3 matched
  const wantsCreative = /creat|design|visual|art|aesthetic|user/.test(normalized);
  const wantsData = /number|math|analy|chart|data|pattern|logic/.test(normalized);
  const wantsBuild = /build|code|app|website|tech|software/.test(normalized);
  const wantsPeople = /people|lead|manage|business|talk|strategy/.test(normalized);

  const priorityOrder: string[] = [];
  if (wantsCreative) priorityOrder.push("ui-ux-designer");
  if (wantsData) priorityOrder.push("data-analyst");
  if (wantsBuild) priorityOrder.push("web-developer");
  if (wantsPeople) priorityOrder.push("product-manager");
  priorityOrder.push("data-analyst", "web-developer", "ui-ux-designer");

  for (const id of priorityOrder) {
    if (recommended.length >= 3) break;
    const found = CAREER_TRACKS.find((t) => t.id === id);
    if (found && !recommended.some((r) => r.id === found.id)) {
      recommended.push(found);
    }
  }

  const interestNote = wantsCreative && wantsBuild
    ? "Tailored for your blend of creativity and tech"
    : wantsData
      ? "Tailored for analytical & structured problem-solving"
      : wantsPeople
        ? "Tailored for strategy, communication & product impact"
        : "Top 3 beginner-friendly tech paths to compare side-by-side";

  return {
    mode: "discovery",
    recommendedTracks: recommended.slice(0, 3),
    detectedInterestNote: interestNote,
    novaMessage:
      "It is completely normal to feel unsure — most students do! Take a breath. Based on what you shared, I narrowed things down to 3 high-growth paths below so you can compare them side-by-side and open any full Blueprint whenever one clicks.",
  };
}

export function formatRoadmapMarkdown(params: {
  track: CareerTrack;
  ownedSkillIds: string[];
  completedTaskIds: string[];
  dailyHours: number;
  busyWeekMode: boolean;
}): string {
  const { track, ownedSkillIds, completedTaskIds, dailyHours, busyWeekMode } = params;
  const strengths = track.skills.filter((s) => ownedSkillIds.includes(s.id));
  const gaps = track.skills.filter((s) => !ownedSkillIds.includes(s.id));
  const completedCount = track.timetable.filter((t) => completedTaskIds.includes(t.id)).length;

  const lines: string[] = [
    `# CareerPath AI — ${track.title} A-to-Z Blueprint`,
    `Generated with Nova • Target pace: ${busyWeekMode ? "Exam / Busy Week Mode (15–20 min/day)" : `${dailyHours} hr(s)/day`}`,
    ``,
    `## A Day in the Life`,
    `- **Morning:** ${track.dayInTheLife.morning}`,
    `- **Midday:** ${track.dayInTheLife.midday}`,
    `- **Afternoon:** ${track.dayInTheLife.afternoon}`,
    `- **Reality Check:** ${track.dayInTheLife.realityCheck}`,
    ``,
    `## Skill Gap Analyzer`,
    `### Existing Strengths (${strengths.length})`,
    ...(strengths.length > 0 ? strengths.map((s) => `- [x] ${s.name}`) : ["- None marked yet"]),
    ``,
    `### Missing Skills to Focus On (${gaps.length})`,
    ...(gaps.length > 0 ? gaps.map((s) => `- [ ] ${s.name} — ${s.whyItMatters}`) : ["- All core skills covered!"]),
    ``,
    `## Smart Skill Timetable (${completedCount}/${track.timetable.length} completed)`,
    ...track.timetable.map((item) => {
      const checked = completedTaskIds.includes(item.id) ? "x" : " ";
      const task = busyWeekMode ? item.busyWeekTask : item.normalTask;
      return `- [${checked}] **${item.week} — ${item.title}:** ${task}`;
    }),
    ``,
    `## Free Resources`,
    ...track.resources.map((r) => `- ${r.title} (${r.provider}, ${r.duration}) — ${r.url}`),
    ``,
    `## Resume Mini-Projects`,
    ...track.miniProjects.map((p) => `- **${p.title}:** ${p.summary}\n  - Resume bullet: "${p.resumeBullet}"`),
  ];

  return lines.join("\n");
}
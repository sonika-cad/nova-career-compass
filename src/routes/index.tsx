import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarCheck2,
  Compass,
  RotateCcw,
  SendHorizontal,
  Sparkles,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CAREER_TRACKS, EXAMPLE_PROMPTS, type CareerTrack } from "@/data/careers";
import { analyzeCareerIntent, type NovaIntentResult } from "@/lib/nova-intent";
import { CareerDiscoveryView } from "@/components/CareerDiscoveryView";
import { CareerBlueprintView, type BlueprintTab } from "@/components/CareerBlueprintView";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CareerPath AI — Meet Nova, Your AI Career Mentor" },
      {
        name: "description",
        content:
          "Tell Nova what's on your mind about your career. Explore tailored tech paths, map your skill gaps, and follow a realistic weekly timetable.",
      },
      { property: "og:title", content: "CareerPath AI — Meet Nova, Your AI Career Mentor" },
      {
        property: "og:description",
        content:
          "Explore tailored tech careers, analyze your skill gaps, and follow an adaptive roadmap with Nova.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CareerPathHome,
});

const FEATURE_CARDS = [
  {
    id: "discovery",
    title: "Career Discovery",
    description: "Unsure where to start? Compare 3 tailored paths side-by-side without the overwhelm.",
    cta: "Explore 3 paths",
    icon: Compass,
  },
  {
    id: "skills",
    title: "Skill Gap Analysis",
    description: "See your existing strengths in green and exact missing skills in amber — updated live.",
    cta: "Check skill gaps",
    icon: Target,
  },
  {
    id: "plan",
    title: "A Plan You'll Follow",
    description: "Pick your daily hours, check off milestones, and toggle Exam / Busy Week Mode anytime.",
    cta: "Preview timetable",
    icon: CalendarCheck2,
  },
] as const;

function CareerPathHome() {
  const [promptInput, setPromptInput] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);
  const [intentResult, setIntentResult] = useState<NovaIntentResult | null>(null);
  const [blueprintTab, setBlueprintTab] = useState<BlueprintTab>("skills");
  const workspaceRef = useRef<HTMLDivElement | null>(null);

  const scrollToWorkspace = () => {
    window.requestAnimationFrame(() => {
      workspaceRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const runPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      setInputError("Tell Nova a little about your career thoughts, or click one of the prompts below.");
      return;
    }
    setInputError(null);
    setPromptInput(trimmed);
    setBlueprintTab("skills");
    setIntentResult(analyzeCareerIntent(trimmed));
    scrollToWorkspace();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runPrompt(promptInput);
  };

  const handleSelectTrackFromDiscovery = (track: CareerTrack) => {
    const defaultStrengths = track.skills.filter((s) => s.defaultHave).map((s) => s.id);
    setBlueprintTab("skills");
    setIntentResult({
      mode: "blueprint",
      track,
      detectedStrengthIds: defaultStrengths,
      novaMessage: `Awesome choice! Here is your complete ${track.title} A-to-Z Blueprint. Start with the Day in the Life reality check, then customize your skills and weekly timetable below.`,
    });
    scrollToWorkspace();
  };

  const handleBackToDiscovery = () => {
    setIntentResult(analyzeCareerIntent("I'm confused and want to compare career options"));
    scrollToWorkspace();
  };

  const handleFeatureCardClick = (cardId: (typeof FEATURE_CARDS)[number]["id"]) => {
    setInputError(null);
    if (cardId === "discovery") {
      runPrompt("I'm confused about my career — help me compare top options");
      return;
    }
    const defaultTrack = CAREER_TRACKS[0];
    if (!defaultTrack) return;
    const targetTab: BlueprintTab = cardId === "skills" ? "skills" : "timetable";
    setBlueprintTab(targetTab);
    setIntentResult({
      mode: "blueprint",
      track: defaultTrack,
      detectedStrengthIds: defaultTrack.skills.filter((s) => s.defaultHave).map((s) => s.id),
      novaMessage:
        cardId === "skills"
          ? `Here's a live look at Nova's Skill Gap Analyzer for ${defaultTrack.title}. Click any skill to mark what you already know, or ask Nova above for your own target role!`
          : `Here's Nova's Smart Skill Timetable for ${defaultTrack.title}. Try switching your daily hours or toggling Exam / Busy Week Mode to see how your plan adapts.`,
    });
    scrollToWorkspace();
  };

  const handleReset = () => {
    setIntentResult(null);
    setPromptInput("");
    setInputError(null);
  };

  return (
    <div className="ambient-canvas min-h-screen text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={handleReset}
            className="flex cursor-pointer items-center gap-2.5 text-left"
          >
            <div className="nova-orb flex h-8 w-8 items-center justify-center rounded-lg">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <span className="font-display text-base font-bold tracking-tight text-foreground sm:text-lg">
                CareerPath <span className="text-cyan">AI</span>
              </span>
            </div>
          </button>

          <div className="flex items-center gap-2">
            {intentResult ? (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleReset}
                className="cursor-pointer border-border bg-secondary/60 text-foreground hover:border-cyan/60"
              >
                <RotateCcw className="mr-1.5 h-3.5 w-3.5 text-cyan" />
                New Session
              </Button>
            ) : (
              <span className="rounded-full border border-cyan/30 bg-primary/15 px-3 py-1 text-xs font-medium text-cyan">
                Mentor Nova • Online
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14">
        {/* Hero Section */}
        <section className="mx-auto max-w-4xl space-y-7 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-primary/15 px-3.5 py-1.5 text-xs font-medium text-cyan">
            <span className="h-2 w-2 rounded-full bg-cyan" />
            Meet Nova — Your Empathetic AI Career Mentor
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl sm:leading-[1.08]">
              What&apos;s on your mind about your career right now?
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Whether you feel completely stuck or already have a dream role in mind, tell Nova —
              and get a clear, zero-fluff roadmap built for student life.
            </p>
          </div>

          {/* Working Chat Input Box */}
          <form onSubmit={handleSubmit} className="mx-auto max-w-3xl space-y-2 text-left">
            <div className="glass-panel flex flex-col gap-2 rounded-2xl p-2 sm:flex-row sm:items-center">
              <label htmlFor="nova-chat-input" className="sr-only">
                Ask Nova about your career
              </label>
              <input
                id="nova-chat-input"
                type="text"
                value={promptInput}
                onChange={(e) => {
                  setPromptInput(e.target.value);
                  if (inputError) setInputError(null);
                }}
                placeholder="e.g., I'm confused between design and coding, or I want to become a Data Analyst..."
                className="w-full flex-1 bg-transparent px-3.5 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none sm:text-base"
              />
              <Button
                type="submit"
                className="nova-glow-btn h-11 shrink-0 cursor-pointer rounded-xl border-0 px-5 font-semibold"
              >
                Ask Nova
                <SendHorizontal className="ml-2 h-4 w-4" />
              </Button>
            </div>
            {inputError ? (
              <p role="alert" className="px-2 text-xs font-medium text-warning">
                {inputError}
              </p>
            ) : null}
          </form>

          {/* 4 Clickable Example Prompt Pills */}
          <div className="flex flex-wrap justify-center gap-2.5" aria-label="Example prompts">
            {EXAMPLE_PROMPTS.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => runPrompt(example)}
                className="cursor-pointer rounded-full border border-border bg-secondary/55 px-3.5 py-2 text-left text-xs font-medium text-foreground/90 transition-all hover:border-cyan/60 hover:bg-primary/20 hover:text-foreground sm:text-sm"
              >
                &ldquo;{example}&rdquo;
              </button>
            ))}
          </div>
        </section>

        {/* 3 Interactive Feature Cards */}
        <section aria-label="Core CareerPath AI features" className="grid gap-5 md:grid-cols-3">
          {FEATURE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleFeatureCardClick(card.id)}
                className="glass-card-interactive group flex cursor-pointer flex-col justify-between rounded-2xl p-6 text-left"
              >
                <div className="space-y-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan/30 bg-primary/20 text-cyan">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-bold text-foreground">{card.title}</h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan transition-transform group-hover:translate-x-0.5">
                  {card.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            );
          })}
        </section>

        {/* Live Nova Workspace */}
        {intentResult ? (
          <div ref={workspaceRef} className="scroll-mt-20 pt-2">
            {intentResult.mode === "discovery" ? (
              <CareerDiscoveryView
                novaMessage={intentResult.novaMessage}
                interestNote={intentResult.detectedInterestNote}
                tracks={intentResult.recommendedTracks}
                onSelectTrack={handleSelectTrackFromDiscovery}
              />
            ) : (
              <CareerBlueprintView
                track={intentResult.track}
                novaMessage={intentResult.novaMessage}
                initialStrengthIds={intentResult.detectedStrengthIds}
                initialTab={blueprintTab}
                onBackToDiscovery={handleBackToDiscovery}
              />
            )}
          </div>
        ) : null}
      </main>
    </div>
  );
}

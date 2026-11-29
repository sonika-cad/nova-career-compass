import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Flame,
  ShieldAlert,
  Sun,
  Sunset,
  Sunrise,
  Target,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { CareerTrack } from "@/data/careers";
import { formatRoadmapMarkdown } from "@/lib/nova-intent";
import { NovaMessageBanner } from "@/components/NovaMessageBanner";

export type BlueprintTab = "skills" | "timetable" | "resources";

interface CareerBlueprintViewProps {
  track: CareerTrack;
  novaMessage: string;
  initialStrengthIds: string[];
  initialTab?: BlueprintTab;
  onBackToDiscovery: () => void;
}

const HOUR_OPTIONS = [0.5, 1, 2, 3] as const;

export function CareerBlueprintView({
  track,
  novaMessage,
  initialStrengthIds,
  initialTab = "skills",
  onBackToDiscovery,
}: CareerBlueprintViewProps) {
  const storageKey = `careerpath_progress_${track.id}`;
  const [activeTab, setActiveTab] = useState<BlueprintTab>(initialTab);
  const [ownedSkills, setOwnedSkills] = useState<string[]>(initialStrengthIds);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [dailyHours, setDailyHours] = useState<number>(1);
  const [busyWeekMode, setBusyWeekMode] = useState(false);
  const [copiedRoadmap, setCopiedRoadmap] = useState(false);
  const [copiedBulletIndex, setCopiedBulletIndex] = useState<number | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, track.id]);

  useEffect(() => {
    setOwnedSkills(initialStrengthIds);
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          completedTasks?: string[];
          dailyHours?: number;
          busyWeekMode?: boolean;
        };
        if (Array.isArray(parsed.completedTasks)) setCompletedTasks(parsed.completedTasks);
        if (typeof parsed.dailyHours === "number") setDailyHours(parsed.dailyHours);
        if (typeof parsed.busyWeekMode === "boolean") setBusyWeekMode(parsed.busyWeekMode);
      } else {
        setCompletedTasks([]);
      }
    } catch {
      setCompletedTasks([]);
    }
  }, [track.id, initialStrengthIds, storageKey]);

  const persistProgress = (nextTasks: string[], nextHours: number, nextBusy: boolean) => {
    try {
      window.localStorage.setItem(
        storageKey,
        JSON.stringify({
          completedTasks: nextTasks,
          dailyHours: nextHours,
          busyWeekMode: nextBusy,
        }),
      );
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }
  };

  const toggleSkill = (skillId: string) => {
    setOwnedSkills((prev) =>
      prev.includes(skillId) ? prev.filter((id) => id !== skillId) : [...prev, skillId],
    );
  };

  const toggleTask = (taskId: string) => {
    setCompletedTasks((prev) => {
      const next = prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId];
      persistProgress(next, dailyHours, busyWeekMode);
      return next;
    });
  };

  const handleHoursChange = (hrs: number) => {
    setDailyHours(hrs);
    persistProgress(completedTasks, hrs, busyWeekMode);
  };

  const handleBusyToggle = (checked: boolean) => {
    setBusyWeekMode(checked);
    persistProgress(completedTasks, dailyHours, checked);
    toast(checked ? "Exam / Busy Week Mode enabled" : "Standard study pace restored", {
      description: checked
        ? "Daily tasks switched to 15–20 min lightweight micro-sessions."
        : `Back to your ${dailyHours} hr/day roadmap pace.`,
    });
  };

  const strengths = track.skills.filter((s) => ownedSkills.includes(s.id));
  const missingSkills = track.skills.filter((s) => !ownedSkills.includes(s.id));
  const completedCount = track.timetable.filter((t) => completedTasks.includes(t.id)).length;
  const progressPercent =
    track.timetable.length > 0 ? Math.round((completedCount / track.timetable.length) * 100) : 0;

  const estimatedWeeks = busyWeekMode
    ? "Paused at maintenance pace (keep streak alive)"
    : `~${Math.max(4, Math.round(14 / dailyHours))} weeks at ${dailyHours} hr/day`;

  const getMarkdown = () =>
    formatRoadmapMarkdown({
      track,
      ownedSkillIds: ownedSkills,
      completedTaskIds: completedTasks,
      dailyHours,
      busyWeekMode,
    });

  const handleCopyRoadmap = async () => {
    try {
      await navigator.clipboard.writeText(getMarkdown());
      setCopiedRoadmap(true);
      toast.success("Roadmap copied to clipboard!");
      window.setTimeout(() => setCopiedRoadmap(false), 2200);
    } catch {
      toast.error("Could not access clipboard. Try Download Roadmap instead.");
    }
  };

  const handleDownloadRoadmap = () => {
    const blob = new Blob([getMarkdown()], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${track.id}-roadmap.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success(`Downloaded ${track.id}-roadmap.md`);
  };

  const handleCopyBullet = async (bullet: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(bullet);
      setCopiedBulletIndex(idx);
      toast.success("Resume bullet copied!");
      window.setTimeout(() => setCopiedBulletIndex(null), 2000);
    } catch {
      toast.error("Could not copy bullet point.");
    }
  };

  return (
    <section className="space-y-6" aria-label={`${track.title} Career Blueprint`}>
      <NovaMessageBanner message={novaMessage} tag={`${track.title} Blueprint`} />

      <div className="glass-panel flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={onBackToDiscovery}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-cyan transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Compare other careers
          </button>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {track.title} A-to-Z Blueprint
          </h2>
          <p className="text-sm text-muted-foreground">
            {track.avgEntrySalary} entry range • Job-ready in {track.timeToJobReady} • Coding:{" "}
            {track.codingLevel}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={handleCopyRoadmap}
            className="cursor-pointer border-cyan/35 bg-secondary/70 text-foreground hover:border-cyan/70 hover:bg-secondary"
          >
            {copiedRoadmap ? (
              <Check className="mr-2 h-4 w-4 text-success" />
            ) : (
              <Copy className="mr-2 h-4 w-4 text-cyan" />
            )}
            {copiedRoadmap ? "Copied!" : "Copy Roadmap"}
          </Button>
          <Button
            type="button"
            onClick={handleDownloadRoadmap}
            className="nova-glow-btn cursor-pointer border-0 font-semibold"
          >
            <Download className="mr-2 h-4 w-4" />
            Download Roadmap
          </Button>
        </div>
      </div>

      {/* A Day in the Life Reality Check */}
      <div className="glass-panel space-y-4 rounded-2xl p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-cyan" />
          <h3 className="text-lg font-bold text-foreground sm:text-xl">
            A Day in the Life — Reality Check
          </h3>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-background/45 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan">
              <Sunrise className="h-4 w-4" /> Morning
            </div>
            <p className="mt-2 text-sm leading-relaxed text-foreground/90">
              {track.dayInTheLife.morning}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background/45 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Sun className="h-4 w-4" /> Midday
            </div>
            <p className="mt-2 text-sm leading-relaxed text-foreground/90">
              {track.dayInTheLife.midday}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background/45 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan">
              <Sunset className="h-4 w-4" /> Afternoon
            </div>
            <p className="mt-2 text-sm leading-relaxed text-foreground/90">
              {track.dayInTheLife.afternoon}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-xl border border-warning/35 bg-warning/10 p-4">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
          <p className="text-sm leading-relaxed text-foreground">
            <strong className="font-semibold text-warning">Nova&apos;s Honest Take:</strong>{" "}
            {track.dayInTheLife.realityCheck}
          </p>
        </div>
      </div>

      {/* 3 Blueprint Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={(val) => setActiveTab(val as BlueprintTab)}
        className="space-y-4"
      >
        <TabsList className="glass-panel grid h-auto w-full grid-cols-1 gap-1.5 rounded-xl p-1.5 sm:grid-cols-3">
          <TabsTrigger
            value="skills"
            className="cursor-pointer rounded-lg py-2.5 text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Target className="mr-2 h-4 w-4" />
            Skill Gap Analyzer
          </TabsTrigger>
          <TabsTrigger
            value="timetable"
            className="cursor-pointer rounded-lg py-2.5 text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <CalendarClock className="mr-2 h-4 w-4" />
            Smart Skill Timetable
          </TabsTrigger>
          <TabsTrigger
            value="resources"
            className="cursor-pointer rounded-lg py-2.5 text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <BookOpen className="mr-2 h-4 w-4" />
            Free Resources &amp; Mini-Projects
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: Skill Gap Analyzer */}
        <TabsContent value="skills" className="glass-panel space-y-5 rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold text-foreground">Your Skill Gap Map</h3>
              <p className="text-sm text-muted-foreground">
                Click any skill to update what you already know — your roadmap adapts live.
              </p>
            </div>
            <div className="flex gap-3 text-xs font-semibold">
              <span className="rounded-full border border-success/40 bg-success/15 px-3 py-1 text-success">
                {strengths.length} Strengths
              </span>
              <span className="rounded-full border border-warning/40 bg-warning/15 px-3 py-1 text-warning">
                {missingSkills.length} Missing Skills
              </span>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-3 rounded-xl border border-success/30 bg-success/8 p-4">
              <h4 className="flex items-center gap-2 text-sm font-bold text-success">
                <CheckCircle2 className="h-4 w-4" />
                Existing Strengths ({strengths.length})
              </h4>
              {strengths.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  Click a skill on the right if you already have experience with it.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {strengths.map((skill) => (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => toggleSkill(skill.id)}
                      className="w-full cursor-pointer rounded-xl border border-success/35 bg-background/60 p-3 text-left transition-colors hover:border-success"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-foreground">{skill.name}</span>
                        <span className="rounded-full bg-success/20 px-2 py-0.5 text-xs font-medium text-success">
                          Strength
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{skill.whyItMatters}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-3 rounded-xl border border-warning/30 bg-warning/8 p-4">
              <h4 className="flex items-center gap-2 text-sm font-bold text-warning">
                <Flame className="h-4 w-4" />
                Missing Skills to Build ({missingSkills.length})
              </h4>
              {missingSkills.length === 0 ? (
                <p className="text-xs text-success">
                  You marked every core skill! Jump into the Mini-Projects tab to prove them on your resume.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {missingSkills.map((skill) => (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => toggleSkill(skill.id)}
                      className="w-full cursor-pointer rounded-xl border border-warning/35 bg-background/60 p-3 text-left transition-colors hover:border-warning"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-foreground">{skill.name}</span>
                        <span className="rounded-full bg-warning/20 px-2 py-0.5 text-xs font-medium text-warning">
                          To Learn
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{skill.whyItMatters}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        {/* TAB 2: Smart Skill Timetable */}
        <TabsContent value="timetable" className="glass-panel space-y-5 rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Daily Study Time
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Daily hours selector">
                {HOUR_OPTIONS.map((hrs) => (
                  <Button
                    key={hrs}
                    type="button"
                    size="sm"
                    variant={dailyHours === hrs ? "default" : "outline"}
                    onClick={() => handleHoursChange(hrs)}
                    className={
                      dailyHours === hrs
                        ? "nova-glow-btn cursor-pointer border-0"
                        : "cursor-pointer border-border bg-background/50 text-foreground hover:border-cyan/60"
                    }
                  >
                    {hrs} {hrs === 1 ? "hr" : "hrs"}/day
                  </Button>
                ))}
              </div>
              <p className="text-xs text-cyan">{estimatedWeeks}</p>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-xl border border-primary/35 bg-primary/12 px-4 py-3 sm:justify-start">
              <div>
                <label
                  htmlFor="busy-week-toggle"
                  className="cursor-pointer text-sm font-semibold text-foreground"
                >
                  Exam / Busy Week Mode
                </label>
                <p className="text-xs text-muted-foreground">
                  Shrinks tasks to 15–20 min so you never burn out.
                </p>
              </div>
              <Switch
                id="busy-week-toggle"
                checked={busyWeekMode}
                onCheckedChange={handleBusyToggle}
                aria-label="Exam or Busy Week Mode"
              />
            </div>
          </div>

          <div className="space-y-2 rounded-xl border border-border bg-background/50 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">Roadmap Progress</span>
              <span className="font-display font-bold text-cyan">
                {completedCount}/{track.timetable.length} milestones ({progressPercent}%)
              </span>
            </div>
            <Progress value={progressPercent} className="h-2.5 bg-secondary" />
          </div>

          <div className="space-y-3">
            {track.timetable.map((item) => {
              const isDone = completedTasks.includes(item.id);
              const displayedMinutes = busyWeekMode
                ? 15
                : Math.round(item.baseMinutes * (dailyHours >= 2 ? 1.25 : dailyHours === 0.5 ? 0.5 : 1));
              return (
                <div
                  key={item.id}
                  className={`flex items-start gap-3.5 rounded-xl border p-4 transition-colors ${
                    isDone
                      ? "border-success/40 bg-success/10"
                      : "border-border bg-background/45 hover:border-cyan/40"
                  }`}
                >
                  <Checkbox
                    id={item.id}
                    checked={isDone}
                    onCheckedChange={() => toggleTask(item.id)}
                    className="mt-1 cursor-pointer border-cyan/60 data-[state=checked]:border-success data-[state=checked]:bg-success"
                  />
                  <label htmlFor={item.id} className="min-w-0 flex-1 cursor-pointer space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-primary/20 px-2 py-0.5 text-xs font-semibold text-cyan">
                        {item.week}
                      </span>
                      <span
                        className={`font-display text-sm font-semibold sm:text-base ${
                          isDone ? "text-muted-foreground line-through" : "text-foreground"
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="ml-auto text-xs text-muted-foreground">
                        ~{displayedMinutes} min/day
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {busyWeekMode ? (
                        <>
                          <span className="mr-1.5 font-semibold text-warning">Light Task:</span>
                          {item.busyWeekTask}
                        </>
                      ) : (
                        item.normalTask
                      )}
                    </p>
                  </label>
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* TAB 3: Free Resources & Resume Mini-Projects */}
        <TabsContent value="resources" className="grid gap-5 lg:grid-cols-2">
          <div className="glass-panel space-y-4 rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-cyan" />
              <h3 className="text-lg font-bold text-foreground">100% Free Curated Resources</h3>
            </div>
            <div className="space-y-3">
              {track.resources.map((res) => (
                <a
                  key={res.title}
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background/45 p-4 transition-colors hover:border-cyan/60 hover:bg-background/70"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-foreground">{res.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {res.provider} • {res.type} • {res.duration}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-cyan" />
                </a>
              ))}
            </div>
          </div>

          <div className="glass-panel space-y-4 rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-bold text-foreground">Resume-Ready Mini-Projects</h3>
            </div>
            <div className="space-y-4">
              {track.miniProjects.map((project, idx) => (
                <div
                  key={project.title}
                  className="space-y-3 rounded-xl border border-border bg-background/45 p-4"
                >
                  <div>
                    <h4 className="font-display font-semibold text-foreground">{project.title}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">{project.summary}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.skillsUsed.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-primary/20 px-2.5 py-0.5 text-xs font-medium text-cyan"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="rounded-lg border border-cyan/25 bg-secondary/45 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-cyan">Resume Bullet</span>
                      <button
                        type="button"
                        onClick={() => handleCopyBullet(project.resumeBullet, idx)}
                        className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {copiedBulletIndex === idx ? (
                          <Check className="h-3.5 w-3.5 text-success" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        {copiedBulletIndex === idx ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-foreground/90">
                      &ldquo;{project.resumeBullet}&rdquo;
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
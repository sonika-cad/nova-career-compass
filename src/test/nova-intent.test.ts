import { describe, expect, it } from "vitest";
import { analyzeCareerIntent, formatRoadmapMarkdown } from "@/lib/nova-intent";

describe("Nova conversational intent detection", () => {
  it("routes confused students to discovery mode with 3 tailored career cards", () => {
    const result = analyzeCareerIntent("I'm confused about my career — I like both creativity and tech");
    expect(result.mode).toBe("discovery");
    if (result.mode === "discovery") {
      expect(result.recommendedTracks).toHaveLength(3);
      expect(result.recommendedTracks[0]?.id).toBe("ui-ux-designer");
    }
  });

  it("opens Data Analyst blueprint directly when the student names that goal", () => {
    const result = analyzeCareerIntent("I want to become a Data Analyst in 4 months and know SQL");
    expect(result.mode).toBe("blueprint");
    if (result.mode === "blueprint") {
      expect(result.track.id).toBe("data-analyst");
      expect(result.detectedStrengthIds).toContain("da-sql");
    }
  });

  it("opens Web Developer and UI/UX Designer blueprints directly for specific goals", () => {
    const webRes = analyzeCareerIntent("Help me build a roadmap for Web Developer");
    expect(webRes.mode).toBe("blueprint");
    if (webRes.mode === "blueprint") expect(webRes.track.id).toBe("web-developer");

    const uxRes = analyzeCareerIntent("I'm aiming for UI/UX Designer and already know basic Figma");
    expect(uxRes.mode).toBe("blueprint");
    if (uxRes.mode === "blueprint") {
      expect(uxRes.track.id).toBe("ui-ux-designer");
      expect(uxRes.detectedStrengthIds).toContain("ux-figma");
    }
  });

  it("formats roadmap markdown reflecting busy week mode and completed tasks", () => {
    const result = analyzeCareerIntent("I want to become a Data Analyst");
    expect(result.mode).toBe("blueprint");
    if (result.mode === "blueprint") {
      const firstTask = result.track.timetable[0];
      expect(firstTask).toBeDefined();
      const md = formatRoadmapMarkdown({
        track: result.track,
        ownedSkillIds: result.detectedStrengthIds,
        completedTaskIds: firstTask ? [firstTask.id] : [],
        dailyHours: 1,
        busyWeekMode: true,
      });
      expect(md).toContain("Exam / Busy Week Mode");
      expect(md).toContain("1/5 completed");
      if (firstTask) expect(md).toContain(firstTask.busyWeekTask);
    }
  });
});
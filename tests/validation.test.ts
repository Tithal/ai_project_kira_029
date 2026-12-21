import { describe, expect, it } from "vitest";
import {
  createCampaignSchema,
  createCharacterSchema,
  createSessionSchema,
  uuidSchema,
} from "../lib/validation";

const campaignId = "123e4567-e89b-12d3-a456-426614174000";

describe("validation schemas", () => {
  it("accepts valid campaign, character, and session input", () => {
    expect(createCampaignSchema.safeParse({
      title: "Shadow over Eberron",
      description: "A campaign",
      system: "D&D 5e",
      isPublic: true,
    }).success).toBe(true);

    expect(createCharacterSchema.safeParse({
      campaignId,
      name: "Lyra",
      race: "Elf",
      className: "Wizard",
      level: 20,
      stats: "STR 10",
      notes: "A valid note",
    }).success).toBe(true);

    expect(createSessionSchema.safeParse({
      campaignId,
      number: 1,
      title: "Arrival",
      date: "2026-12-21",
      chronicle: "The party arrived.",
    }).success).toBe(true);

    expect(uuidSchema.safeParse(campaignId).success).toBe(true);
  });

  it("rejects an empty title", () => {
    expect(createCampaignSchema.safeParse({ title: "   " }).success).toBe(false);
    expect(createSessionSchema.safeParse({
      campaignId,
      number: 1,
      title: "",
      date: "2026-12-21",
    }).success).toBe(false);
  });

  it("rejects character levels outside 1..20", () => {
    const base = {
      campaignId,
      name: "Lyra",
      race: "Elf",
      className: "Wizard",
      stats: "",
      notes: "",
    };

    expect(createCharacterSchema.safeParse({ ...base, level: 0 }).success).toBe(false);
    expect(createCharacterSchema.safeParse({ ...base, level: 21 }).success).toBe(false);
  });

  it("rejects a session number less than or equal to zero", () => {
    expect(createSessionSchema.safeParse({
      campaignId,
      number: 0,
      title: "Session",
      date: "2026-12-21",
    }).success).toBe(false);
  });

  it("rejects notes longer than 3000 characters", () => {
    expect(createCharacterSchema.safeParse({
      campaignId,
      name: "Lyra",
      race: "Elf",
      className: "Wizard",
      level: 1,
      notes: "n".repeat(3001),
    }).success).toBe(false);
  });

  it("rejects a chronicle longer than 10000 characters", () => {
    expect(createSessionSchema.safeParse({
      campaignId,
      number: 1,
      title: "Session",
      date: "2026-12-21",
      chronicle: "c".repeat(10001),
    }).success).toBe(false);
  });

  it("rejects invalid UUIDs", () => {
    expect(uuidSchema.safeParse("not-a-uuid").success).toBe(false);
    expect(createCharacterSchema.safeParse({
      campaignId: "not-a-uuid",
      name: "Lyra",
      race: "Elf",
      className: "Wizard",
      level: 1,
    }).success).toBe(false);
  });
});

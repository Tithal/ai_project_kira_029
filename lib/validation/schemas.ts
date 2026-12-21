import { z } from "zod";

export const uuidSchema = z.string().trim().uuid();

export const createCampaignSchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().default(""),
  system: z.string().default(""),
  isPublic: z.boolean().default(false),
  is_public: z.boolean().optional(),
});

export const createCharacterSchema = z.object({
  campaignId: uuidSchema.optional(),
  campaign_id: uuidSchema.optional(),
  name: z.string().trim().min(1),
  race: z.string().trim().min(1),
  className: z.string().trim().min(1).optional(),
  class_name: z.string().trim().min(1).optional(),
  level: z.number().int().min(1).max(20),
  stats: z.string().default(""),
  notes: z.string().max(3000).default(""),
}).refine((value) => value.campaignId !== undefined || value.campaign_id !== undefined, {
  path: ["campaignId"],
}).refine((value) => value.className !== undefined || value.class_name !== undefined, {
  path: ["className"],
});

export const createSessionSchema = z.object({
  campaignId: uuidSchema.optional(),
  campaign_id: uuidSchema.optional(),
  number: z.number().int().positive().optional(),
  session_number: z.number().int().positive().optional(),
  title: z.string().trim().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  chronicle: z.string().max(10000).default(""),
}).refine((value) => value.campaignId !== undefined || value.campaign_id !== undefined, {
  path: ["campaignId"],
}).refine((value) => value.number !== undefined || value.session_number !== undefined, {
  path: ["number"],
});

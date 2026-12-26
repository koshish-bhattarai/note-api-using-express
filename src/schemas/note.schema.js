import { z } from "zod";

const createNoteSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(200, "Title too long"),
  body: z.string().max(10000, "Body too long").optional().default(""),
});

const updateNoteSchema = z.object({
  title: z.string().trim().min(1, "Title cannot be empty").max(200).optional(),
  body: z.string().max(10000).optional(),
});

export { createNoteSchema, updateNoteSchema };

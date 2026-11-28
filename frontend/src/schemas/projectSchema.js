import { z } from "zod";

const optionalUrl = z.url("Enter a valid URL").or(z.literal(""));

export const projectSchema = z.object({
  title: z.string().min(1, "Title is required").max(100, "Max 100 characters"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase letters, numbers and dashes only",
    ),
  description: z.string().min(1, "Description is required"),
  liveUrl: optionalUrl,
  githubUrl: optionalUrl,
  category: z.enum(["Frontend", "Backend", "Full Stack"]),
  technologies: z.string(),
  featured: z.boolean(),
  published: z.boolean(),
});
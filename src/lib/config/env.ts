import "server-only";
import { z } from "zod";

const schema = z.object({
  APP_NAME: z.string().default("LMS"),
  API_URL: z.url(),
  API_TIMEOUT: z.coerce.number().positive().default(30000),
  SESSION_SECRET: z.string().min(32, "minimal 32 karakter"),
  SESSION_COOKIE_NAME: z.string().default("lms_session"),
  SESSION_MAX_AGE: z.coerce.number().positive().default(60 * 60 * 24),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(`Invalid .env Configuration:\n${z.prettifyError(parsed.error)}`);
}

export const env = parsed.data;

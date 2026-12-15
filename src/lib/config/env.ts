import "server-only";
import { z } from "zod";

const schema = z.object({
  APP_NAME: z.string().default("LMS"),
  API_URL: z.url(),
  API_TIMEOUT: z.coerce.number().positive().default(30000),
  SESSION_SECRET: z.string().min(32, "must be at least 32 characters"),
  SESSION_COOKIE_NAME: z.string().default("lms_session"),
  SESSION_MAX_AGE: z.coerce.number().positive().default(60 * 60 * 24 * 7),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(`Invalid .env configuration (run "npm run setup" to create one):\n${z.prettifyError(parsed.error)}`);
}

export const env = parsed.data;

import { z } from "zod";

// The menu comes from the API, so its shape is validated before rendering.
// href must be an internal path ("/..."), not an external URL or "javascript:".
export const menuSchema = z.array(
  z.object({
    id: z.number(),
    code: z.string().min(1),
    label: z.string().min(1),
    href: z.string().regex(/^\/(?!\/)/),
    icon: z.string().optional(),
    exact: z.boolean().optional(),
    soon: z.boolean().optional(),
  }),
);

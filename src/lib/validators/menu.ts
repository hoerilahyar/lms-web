import { z } from "zod";

export const menuSchema = z.array(
  z.object({
    id: z.string().min(1),
    label: z.string().min(1),
    href: z.string().regex(/^\/(?!\/)/),
    icon: z.string().optional(),
    exact: z.boolean().optional(),
    soon: z.boolean().optional(),
  }),
);
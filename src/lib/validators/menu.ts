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

// Admin list: lenient, because rows may be incomplete and `href` is shown as text, never as a link.
export const menuRowsSchema = z.array(
  z.object({
    id: z.number(),
    code: z.string(),
    label: z.string(),
    href: z.string(),
    icon: z.string().optional(),
    exact: z.boolean().optional(),
    soon: z.boolean().optional(),
  }),
);

// Admin form input (create/edit). `soon` maps to `coming_soon` in the API.
const menuFields = {
  label: z.string().trim().min(1, "Label is required").max(100, "Label is too long"),
  href: z
    .string()
    .trim()
    .max(255, "Path is too long")
    .regex(/^\/(?!\/)/, 'Path must start with "/" (not "//")'),
  icon: z.string().trim().max(50, "Icon name is too long"),
  exact: z.boolean(),
  soon: z.boolean(),
};

export const updateMenuSchema = z.object(menuFields);

export const createMenuSchema = z.object({
  code: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9._-]{3,100}$/, "Code: 3-100 characters, letters, digits, dot, dash or underscore"),
  sort_order: z.number().int("Order must be a whole number"),
  is_active: z.boolean(),
  ...menuFields,
});

export type MenuUpdateInput = z.infer<typeof updateMenuSchema>;
export type MenuCreateInput = z.infer<typeof createMenuSchema>;
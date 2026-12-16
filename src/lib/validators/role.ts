import { z } from "zod";

// The role comes from the API, so its shape is validated before rendering.
// href must be an internal path ("/..."), not an external URL or "javascript:".
export const roleSchema = z.array(
  z.object({
    id: z.number(),
    code: z.string().min(1),
    name: z.string().min(1),
    description: z.string().optional(),
    is_system: z.boolean().optional(),
  }),
);

// Admin list: lenient, because rows may be incomplete and `href` is shown as text, never as a link.
export const roleRowSchema = z.object({
  id: z.number(),
  code: z.string(),
  name: z.string(),
  description: z.string().optional(),
  is_system: z.boolean().optional(),
});


// Admin form input (create/edit). `soon` maps to `coming_soon` in the API.
const roleFields = {
  name: z.string().trim().min(1, "Name is required").max(100, "Name is too long"),
  description: z.string().optional(),
  is_system: z.boolean(),
};

export const updateRoleSchema = z.object(roleFields);

export const createRoleSchema = z.object({
  code: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9._-]{3,100}$/, "Code: 3-100 characters, letters, digits, dot, dash or underscore"),
  ...roleFields,
});

export const roleRowsSchema = z.array(roleRowSchema);
export type RoleUpdateInput = z.infer<typeof updateRoleSchema>;
export type RoleCreateInput = z.infer<typeof createRoleSchema>;
export type RoleRow = z.infer<typeof roleRowSchema>;
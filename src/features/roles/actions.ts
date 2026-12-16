"use server";

import { revalidatePath } from "next/cache";
import { handleUnauthorized, requireRole } from "@/lib/auth/guard";
import { ApiError } from "@/lib/errors";
import { createRoleSchema, updateRoleSchema } from "@/lib/validators/role";
import { roleService } from "@/services/role.service";

export type ActionState = {
  ok?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
};

const text = (form: FormData, key: string) => String(form.get(key) ?? "");
const flag = (form: FormData, key: string) => form.get(key) === "on";

// Runs an API call as admin. API errors become a message for the form; an expired token goes through the refresh route.
async function run(task: (token: string) => Promise<unknown>): Promise<ActionState> {
  const { accessToken } = await requireRole("admin");
  try {
    await task(accessToken);
  } catch (error) {
    await handleUnauthorized(error);
    if (error instanceof ApiError) return { error: error.message };
    throw error;
  }
  // Layout too: the sidebar role is loaded there and may have changed.
  revalidatePath("/", "layout");
  return { ok: true };
}

function fieldErrors(issues: { path: PropertyKey[]; message: string }[]) {
  const result: Record<string, string> = {};
  for (const issue of issues) result[String(issue.path[0])] ??= issue.message;
  return result;
}

export async function createRole(form: FormData): Promise<ActionState> {
  const input = createRoleSchema.safeParse({
    code: text(form, "code"),
    name: text(form, "name"),
    description: text(form, "description"),
    is_system: flag(form, "is_system"),
  });
  if (!input.success) return { fieldErrors: fieldErrors(input.error.issues) };
  return run((token) => roleService.create(input.data, token));
}

export async function updateRole(id: number, form: FormData): Promise<ActionState> {
  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid role id" };
  const input = updateRoleSchema.safeParse({
    name: text(form, "name"),
    description: text(form, "description"),
  });
  if (!input.success) return { fieldErrors: fieldErrors(input.error.issues) };
  return run((token) => roleService.update(id, input.data, token));
}

export async function deleteRole(id: number): Promise<ActionState> {
  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid role id" };
  return run((token) => roleService.remove(id, token));
}
"use server";

import { revalidatePath } from "next/cache";
import { handleUnauthorized, requireRole } from "@/lib/auth/guard";
import { ApiError } from "@/lib/errors";
import { createMenuSchema, updateMenuSchema } from "@/lib/validators/menu";
import { menuService } from "@/services/menu.service";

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
  // Layout too: the sidebar menu is loaded there and may have changed.
  revalidatePath("/", "layout");
  return { ok: true };
}

function fieldErrors(issues: { path: PropertyKey[]; message: string }[]) {
  const result: Record<string, string> = {};
  for (const issue of issues) result[String(issue.path[0])] ??= issue.message;
  return result;
}

export async function createMenu(form: FormData): Promise<ActionState> {
  const input = createMenuSchema.safeParse({
    code: text(form, "code"),
    label: text(form, "label"),
    href: text(form, "href"),
    icon: text(form, "icon"),
    sort_order: Number(text(form, "sort_order") || 0),
    exact: flag(form, "exact"),
    soon: flag(form, "soon"),
    is_active: flag(form, "is_active"),
  });
  if (!input.success) return { fieldErrors: fieldErrors(input.error.issues) };
  return run((token) => menuService.create(input.data, token));
}

export async function updateMenu(id: number, form: FormData): Promise<ActionState> {
  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid menu id" };
  const input = updateMenuSchema.safeParse({
    label: text(form, "label"),
    href: text(form, "href"),
    icon: text(form, "icon"),
    exact: flag(form, "exact"),
    soon: flag(form, "soon"),
  });
  if (!input.success) return { fieldErrors: fieldErrors(input.error.issues) };
  return run((token) => menuService.update(id, input.data, token));
}

export async function deleteMenu(id: number): Promise<ActionState> {
  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid menu id" };
  return run((token) => menuService.remove(id, token));
}
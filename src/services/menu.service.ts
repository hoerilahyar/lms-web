import "server-only";
import { api } from "@/lib/api";
import { menuRowsSchema, menuSchema, type MenuCreateInput, type MenuUpdateInput } from "@/lib/validators/menu";

export const menuService = {
  /** Menu for the role of the token owner. */
  get: async (token: string) => menuSchema.parse(await api.get<unknown>("/my-menu", { token })),
  /** All menu items, for the admin page (needs menu.read). */
  list: async (token: string) => menuRowsSchema.parse(await api.get<unknown>("/menus", { token })),
  /** Needs menu.create. */
  create: ({ soon, ...input }: MenuCreateInput, token: string) =>
    api.post("/menus", { ...input, coming_soon: soon }, { token }),
  /** Needs menu.update. The API keeps fields that are not sent (order, active, role, permission). */
  update: (id: number, { soon, ...input }: MenuUpdateInput, token: string) =>
    api.put(`/menus/${id}`, { ...input, coming_soon: soon }, { token }),
  /** Needs menu.delete. */
  remove: (id: number, token: string) => api.delete(`/menus/${id}`, { token }),
};
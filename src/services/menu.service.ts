import "server-only";
import { api } from "@/lib/api";
import { menuSchema } from "@/lib/validators/menu";

export const menuService = {
  /** Menu for the role of the token owner. */
  get: async (token: string) => menuSchema.parse(await api.get<unknown>("/my-menu", { token })),
};

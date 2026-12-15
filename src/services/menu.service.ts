import "server-only";
import { api } from "@/lib/api";
import { menuSchema } from "@/lib/validators/menu";

export const menuService = {
  get: async (token: string) => menuSchema.parse(await api.get<unknown>("/menu", { token })),
};
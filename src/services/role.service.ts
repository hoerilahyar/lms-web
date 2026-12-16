import "server-only";
import { api } from "@/lib/api";
import { roleRowsSchema, roleSchema, type RoleCreateInput, type RoleUpdateInput } from "@/lib/validators/role";

export const roleService = {
  /** All role items, for the admin page (needs role.read). */
  list: async (token: string) => roleRowsSchema.parse(await api.get<unknown>("/roles", { token })),
  /** Needs role.create. */
  create: ({ ...input }: RoleCreateInput, token: string) =>
    api.post("/roles", { ...input }, { token }),
  /** Needs role.update. The API keeps fields that are not sent (order, active, role, permission). */
  update: (id: number, { ...input }: RoleUpdateInput, token: string) =>
    api.put(`/roles/${id}`, { ...input }, { token }),
  /** Needs role.delete. */
  remove: (id: number, token: string) => api.delete(`/roles/${id}`, { token }),
};
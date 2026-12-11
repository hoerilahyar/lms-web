"use client";

import { useActionState } from "react";
import { cn } from "@/lib/utils/cn";
import { login } from "./actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});

  return (
    <form action={action} className="card space-y-3">
      <label className="block text-sm">
        Email
        <input name="email" type="email" required className="input mt-1" />
      </label>
      <label className="block text-sm">
        Password
        <input name="password" type="password" required className="input mt-1" />
      </label>
      {state.error && <p role="alert" className="text-sm text-red-600">{state.error}</p>}
      <button disabled={pending} className={cn("btn w-full", pending && "opacity-60")}>
        {pending ? "Processing..." : "Login"}
      </button>
    </form>
  );
}

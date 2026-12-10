"use client";

import { useActionState } from "react";
import { login, type FormState } from "../actions";

const initial: FormState = {};

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initial);

  return (
    <form action={formAction} className="mx-auto flex max-w-sm flex-col gap-4 py-10">
      <h1 className="text-3xl font-extrabold">Admin</h1>
      <input
        name="password"
        type="password"
        placeholder="Password"
        required
        className="rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 outline-none focus:border-red-600"
      />
      {state.error && <p className="text-sm text-red-500">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-red-600 px-5 py-3 font-bold hover:bg-red-500 disabled:opacity-50"
      >
        {pending ? "Checking…" : "Log in"}
      </button>
    </form>
  );
}
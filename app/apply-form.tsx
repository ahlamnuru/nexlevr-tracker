"use client";

import { useActionState } from "react";
import { submitApplication, type FormState } from "./actions";
import { DOMAINS } from "@/lib/domains";

const initial: FormState = {};
const field =
  "w-full rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-white placeholder-neutral-600 outline-none focus:border-red-600";

export default function ApplyForm() {
  const [state, formAction, pending] = useActionState(submitApplication, initial);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input name="full_name" placeholder="Full name" required className={field} maxLength={100} />
      <input name="email" type="email" placeholder="Email" required className={field} maxLength={200} />
      <select name="domain" required defaultValue="" className={field}>
        <option value="" disabled>
          Choose a domain
        </option>
        {DOMAINS.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>
      <input
        name="portfolio_url"
        placeholder="Portfolio or GitHub link (optional)"
        className={field}
        maxLength={300}
      />
      <textarea
        name="message"
        rows={4}
        placeholder="Why do you want to join? (optional)"
        className={field}
        maxLength={1000}
      />
      {state.error && <p className="text-sm text-red-500">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-red-600 px-5 py-3 font-bold transition hover:bg-red-500 disabled:opacity-50"
      >
        {pending ? "Sending…" : "Submit application"}
      </button>
    </form>
  );
}
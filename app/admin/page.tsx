import { Suspense } from "react";
import { cookies } from "next/headers";
import { getSupabase } from "@/lib/supabase";
import { COOKIE, tokenFor, safeEqual } from "@/lib/auth";
import { logout } from "../actions";
import LoginForm from "./login-form";

export const metadata = { title: "Admin", robots: { index: false } };

type Application = {
  id: string;
  created_at: string;
  full_name: string;
  email: string;
  domain: string;
  portfolio_url: string | null;
  message: string | null;
};

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-10">
      <Suspense fallback={<p className="text-neutral-500">Loading…</p>}>
        <AdminContent />
      </Suspense>
    </main>
  );
}

async function AdminContent() {
  const expected = process.env.ADMIN_PASSWORD;
  const store = await cookies();
  const session = store.get(COOKIE)?.value ?? "";
  const authed = !!expected && safeEqual(session, tokenFor(expected));

  if (!authed) return <LoginForm />;

  const { data, error } = await getSupabase()
    .from("applications")
    .select("*")
    .order("created_at", { ascending: false });

  if (error)
    return <p className="text-red-500">Could not load applications.</p>;

  const apps = (data ?? []) as Application[];
  const groups: Record<string, Application[]> = {};
  for (const a of apps) (groups[a.domain] ??= []).push(a);

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-extrabold">
          Applications <span className="text-red-600">({apps.length})</span>
        </h1>
        <form action={logout}>
          <button className="text-sm text-neutral-400 hover:text-white">
            Log out
          </button>
        </form>
      </div>

      {apps.length === 0 && (
        <p className="text-neutral-500">No applications yet.</p>
      )}

      {Object.entries(groups).map(([domain, list]) => (
        <section key={domain} className="mb-10">
          <h2 className="mb-3 text-xl font-bold">
            {domain} <span className="text-neutral-500">· {list.length}</span>
          </h2>
          <div className="flex flex-col gap-3">
            {list.map((a) => (
              <article
                key={a.id}
                className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-bold">{a.full_name}</p>
                  <p className="text-xs text-neutral-500">
                    {new Date(a.created_at).toLocaleString("en-GB", {
                      timeZone: "UTC",
                    })}{" "}
                    UTC
                  </p>
                </div>
                <a
                  href={`mailto:${a.email}`}
                  className="block text-sm text-neutral-400 hover:text-white"
                >
                  {a.email}
                </a>
                {a.portfolio_url && (
                  <a
                    href={a.portfolio_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block break-all text-sm text-red-500 hover:underline"
                  >
                    {a.portfolio_url}
                  </a>
                )}
                {a.message && (
                  <p className="mt-3 whitespace-pre-wrap text-sm text-neutral-300">
                    {a.message}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

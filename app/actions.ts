"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { getSupabase } from "@/lib/supabase";
import { DOMAINS } from "@/lib/domains";
import { COOKIE, tokenFor, safeEqual } from "@/lib/auth";

export type FormState = { error?: string };

export async function submitApplication(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const fullName = String(formData.get("full_name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const domain = String(formData.get("domain") ?? "");
  const portfolio = String(formData.get("portfolio_url") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (fullName.length < 2 || fullName.length > 100)
    return { error: "Please enter your full name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200)
    return { error: "Please enter a valid email address." };
  if (!DOMAINS.includes(domain)) return { error: "Please choose a domain." };
  if (portfolio && !/^https?:\/\//i.test(portfolio))
    return { error: "Portfolio link must start with http:// or https://" };
  if (portfolio.length > 300 || message.length > 1000)
    return { error: "Something you entered is too long." };

  const { error } = await getSupabase().from("applications").insert({
    full_name: fullName,
    email,
    domain,
    portfolio_url: portfolio || null,
    message: message || null,
  });

  if (error) {
    console.error(error);
    return { error: "Could not save your application. Please try again." };
  }

  redirect("/thanks");
}

export async function login(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return { error: "Admin password is not set on the server." };

  const input = String(formData.get("password") ?? "");
  if (!safeEqual(tokenFor(input), tokenFor(expected)))
    return { error: "Wrong password." };

  const store = await cookies();
  store.set(COOKIE, tokenFor(expected), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  redirect("/admin");
}

export async function logout() {
  const store = await cookies();
  store.delete(COOKIE);
  redirect("/admin");
}
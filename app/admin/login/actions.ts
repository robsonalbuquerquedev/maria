
"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const ADMIN_USER_ID = "13360916-d8dc-4639-95e7-23b6fa897f7f";

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    redirect("/admin/login?error=invalid");
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    redirect("/admin/login?error=invalid");
  }

  const { data, error: claimsError } =
    await supabase.auth.getClaims();

  if (
    claimsError ||
    !data ||
    data.claims?.sub !== ADMIN_USER_ID
  ) {
    await supabase.auth.signOut();
    redirect("/admin/login?error=unauthorized");
  }

  redirect("/admin/estoque");
}

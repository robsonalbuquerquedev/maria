
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const ADMIN_USER_ID = "13360916-d8dc-4639-95e7-23b6fa897f7f";

export async function requireAdmin() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  if (
    error ||
    !data ||
    data.claims?.sub !== ADMIN_USER_ID
  ) {
    redirect("/admin/login");
  }

  return supabase;
}

import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";

export interface AdminUser {
  id: string;
  email: string;
}

export async function getCurrentUser() {
  const supabase = await createServerSupabase();
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user ?? null;
}

/** Returns the admin user when signed in and listed in admin_users. */
export async function getAdminUser(): Promise<AdminUser | null> {
  const supabase = await createServerSupabase();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("admin_users")
    .select("user_id, email")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error || !data) return null;

  const row = data as { user_id: string; email: string | null };
  return { id: user.id, email: user.email ?? row.email ?? "" };
}

export async function requireAdmin(): Promise<AdminUser> {
  const admin = await getAdminUser();
  if (!admin) {
    redirect("/admin/login");
  }
  return admin;
}

import "server-only";

import { redirect } from "next/navigation";
import { createSupabaseServerClient, isSupabaseConfigured } from "./supabase/server";

export function sanitizeNextPath(value) {
  if (
    typeof value === "string" &&
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.includes("\\")
  ) {
    return value;
  }

  return "/dashboard";
}

export async function getCurrentClaims() {
  if (!isSupabaseConfigured()) return null;

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error) throw new Error(`Could not verify the current user: ${error.message}`);

  return data?.claims?.sub ? data.claims : null;
}

export async function requireUser(path = "/dashboard") {
  const nextPath = sanitizeNextPath(path);

  if (!isSupabaseConfigured()) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}&setup=supabase`);
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }

  return {
    supabase,
    userId: data.claims.sub,
    claims: data.claims
  };
}

export async function loadProfile(supabase, userId, claims) {
  const { data, error } = await supabase
    .from("profiles")
    .select("full_name, avatar_path")
    .eq("id", userId)
    .maybeSingle();

  if (error) throw new Error(`Could not load your profile: ${error.message}`);

  const profile = data ?? {
    full_name: claims.user_metadata?.full_name ?? claims.user_metadata?.name ?? "",
    avatar_path: null
  };

  let avatarUrl = null;
  if (profile.avatar_path) {
    const { data: signedImage, error: signedImageError } = await supabase.storage
      .from("avatars")
      .createSignedUrl(profile.avatar_path, 60 * 60);

    if (signedImageError) {
      throw new Error(`Could not load your profile photo: ${signedImageError.message}`);
    }

    avatarUrl = signedImage.signedUrl;
  }

  return {
    id: userId,
    email: claims.email ?? "",
    fullName: profile.full_name || claims.user_metadata?.name || "Home-LAB user",
    avatarPath: profile.avatar_path,
    avatarUrl
  };
}

export async function loadDevices(supabase) {
  const { data, error } = await supabase
    .from("devices")
    .select("id, name, specifications, storage_used_gb, storage_total_gb, temperature_c, status")
    .order("created_at", { ascending: false });

  if (error) throw new Error(`Could not load your devices: ${error.message}`);
  return data ?? [];
}

export async function loadActiveSubscription(supabase) {
  const { data, error } = await supabase
    .from("subscriptions")
    .select("plan_id, status, current_period_end, provider_subscription_id, scheduled_plan_id, scheduled_change_at")
    .eq("status", "active")
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw new Error(`Could not load your current plan: ${error.message}`);
  return data;
}

export async function loadActivePlanId(supabase) {
  const subscription = await loadActiveSubscription(supabase);
  return subscription?.plan_id ?? "basic";
}

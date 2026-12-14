import { NextResponse } from "next/server";
import { sanitizeNextPath } from "../../../lib/auth";
import { isSupabaseConfigured, createSupabaseServerClient } from "../../../lib/supabase/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const nextPath = sanitizeNextPath(searchParams.get("next"));
  const code = searchParams.get("code");

  if (!code || !isSupabaseConfigured()) {
    return NextResponse.redirect(new URL("/login?error=auth_callback", request.url));
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    return NextResponse.redirect(new URL("/login?error=auth_callback", request.url));
  }

  return NextResponse.redirect(new URL(nextPath, request.url));
}

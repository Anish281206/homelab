export const metadata = { title: "Account Access — Home-LAB", description: "Sign in to your Home-LAB account to manage devices and service settings." };

import Content from "../_content/login.jsx";
import { getCurrentClaims, sanitizeNextPath } from "../../lib/auth";
import { redirect } from "next/navigation";

export default async function Page({ searchParams }) {
  const params = await searchParams;
  const nextPath = sanitizeNextPath(params?.next);
  const claims = await getCurrentClaims();
  if (claims) redirect(nextPath);

  const initialError = params?.error === "auth_callback"
    ? "Google sign-in could not be completed. Please try again."
    : "";

  return <Content nextPath={nextPath} setupRequired={params?.setup === "supabase"} initialError={initialError} />;
}

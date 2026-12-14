export const metadata = { title: "Payment — Home-LAB", description: "Choose a Home-LAB plan and authorize recurring payments securely with Razorpay." };

import Content from "../_content/payment.jsx";
import { getPlan } from "../../lib/plans";
import { loadActiveSubscription, requireUser } from "../../lib/auth";
import { redirect } from "next/navigation";

export default async function Page({ searchParams }) {
  const params = await searchParams;
  const plan = getPlan(params?.plan);
  if (!plan || plan.id === "basic") redirect("/plans");
  const { supabase, claims } = await requireUser(`/payment?plan=${plan.id}`);
  const activeSubscription = await loadActiveSubscription(supabase);
  if (activeSubscription?.plan_id === plan.id) redirect("/plans");
  const scheduledPlan = activeSubscription?.scheduled_plan_id
    ? getPlan(activeSubscription.scheduled_plan_id)
    : null;

  const user = {
    email: claims.email ?? "",
    fullName: claims.user_metadata?.full_name || claims.user_metadata?.name || ""
  };

  return <Content plan={plan} user={user} activeSubscription={activeSubscription} scheduledPlan={scheduledPlan} />;
}

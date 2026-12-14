export const metadata = { title: "Customer Care — Home-LAB", description: "Get help with your Home-LAB account and connected devices." };
export const dynamic = "force-dynamic";

import Content from "../_content/support.jsx";
import { requireUser } from "../../lib/auth";

export default async function Page() {
  await requireUser("/support");
  const configuredPhone = process.env.SUPPORT_PHONE || "";
  const phone = /^\+[1-9]\d{7,14}$/.test(configuredPhone) ? configuredPhone : "";
  return <Content phone={phone} />;
}

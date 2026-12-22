import { Access } from "@/components/platform/Access";
import { identity, clerkReady } from "@/lib/platform/server";
export const dynamic = "force-dynamic";
export default async function Login() {
  return <Access signed={!!(await identity())} configured={clerkReady} />;
}

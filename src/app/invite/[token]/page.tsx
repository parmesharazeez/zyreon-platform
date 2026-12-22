import { Access } from "@/components/platform/Access";
import { identity, clerkReady } from "@/lib/platform/server";
import { notFound } from "next/navigation";
export const metadata = {
  robots: { index: false },
  referrer: "no-referrer" as const,
};
export default async function Invite({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  if (!/^[a-f0-9]{64}$/.test(token)) notFound();
  return (
    <Access
      signed={!!(await identity())}
      configured={clerkReady}
      invite={token}
    />
  );
}

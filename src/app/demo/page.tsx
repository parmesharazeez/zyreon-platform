import { founder, seed } from "@/lib/platform/demo";
import Workspace from "@/components/platform/Workspace";
export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false } };
export default async function Demo({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const client = (await searchParams).view === "client";
  return (
    <Workspace actor={founder} initial={seed()} demo initialClient={client} />
  );
}

import Portal from "@/components/platform/Portal";
export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false } };
export default function Page() {
  return <Portal admin={false} />;
}

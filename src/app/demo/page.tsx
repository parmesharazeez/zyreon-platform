import { founder, seed } from "@/lib/platform/demo";
import Workspace from "@/components/platform/Workspace";
export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false } };
export default function Demo() {
  return <Workspace actor={founder} initial={seed()} demo />;
}

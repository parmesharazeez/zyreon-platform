import { ClerkProvider } from "@clerk/nextjs";
import SiteFrame from "@/components/agency/SiteFrame";
export { metadata, viewport } from "@/components/agency/SiteFrame";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <SiteFrame>{children}</SiteFrame>
    </ClerkProvider>
  );
}

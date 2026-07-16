import { MobileContainer } from "@/components/layout/MobileContainer";
import { BottomNavigation } from "@/components/layout/BottomNavigation";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <MobileContainer>
      <main className="pb-20">{children}</main>
      <BottomNavigation />
    </MobileContainer>
  );
}

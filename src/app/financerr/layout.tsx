import FinancerrHeader from "@/components/financerr/FinancerrHeader";
import FinancerrFooter from "@/components/financerr/FinancerrFooter";

export default function FinancerrLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <FinancerrHeader />
      <div className="flex-1">{children}</div>
      <FinancerrFooter />
    </div>
  );
}

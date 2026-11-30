import type { Metadata } from "next";
import SecugerHeader from "@/components/secuger/SecugerHeader";
import SecugerFooter from "@/components/secuger/SecugerFooter";

export const metadata: Metadata = {
  title: "Secuger — Smart Home Security Systems",
  description:
    "Smart home security, CCTV installation, door sensors, and 24/7 monitoring by Secuger.",
};

export default function SecugerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SecugerHeader />
      <main>{children}</main>
      <SecugerFooter />
    </div>
  );
}

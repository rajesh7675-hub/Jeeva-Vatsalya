import type { Metadata } from "next";
import "./globals.css";
import "./jeeva-standalone.css";
import { AdminProvider } from "@/lib/store";

export const metadata: Metadata = {
  title: "Jeeva Vatsalya | Rescue & Rehabilitation Centre, Hyderabad",
  description:
    "Official website for Jeeva Vatsalya Animal Rescue & Rehabilitation Centre in Bachupally, Hyderabad. Emergency 24/7 trauma rescue, clinical surgery, compassionate rehabilitation, and animal adoption.",
  keywords: [
    "Jeeva Vatsalya",
    "Animal Rescue Hyderabad",
    "Bachupally Animal Sanctuary",
    "Dog Rescue Hyderabad",
    "Adopt Animals Hyderabad",
    "80G Animal Welfare Donation",
    "Animal Emergency Ambulance Hyderabad"
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased font-sans bg-[#FAF8F5] text-[#21201E]">
        <AdminProvider>{children}</AdminProvider>
      </body>
    </html>
  );
}

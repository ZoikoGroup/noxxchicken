"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "../navbar/components/Navbar";
import Footer from "../footer/components/Footer";

// Routes that render only the designed page content — no site header/footer.
const BARE_DESIGN_ROUTES = new Set<string>(["/communityengagement"]);

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const bare = BARE_DESIGN_ROUTES.has(pathname ?? "");

  return (
    <>
      {!bare && <Navbar />}
      <div className="flex-1 w-full">{children}</div>
      {!bare && <Footer />}
    </>
  );
}

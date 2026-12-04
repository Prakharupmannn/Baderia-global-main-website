"use client";

import { usePathname } from "next/navigation";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import RouteLoader from "@/components/common/RouteLoader";
import Chatbot from "@/components/chatbot/Chatbot";

const ISOLATED_PREFIXES = ["/login", "/admin", "/auth"];

export default function PublicShell({ children }) {
  const pathname = usePathname() || "/";
  const isIsolated = ISOLATED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (isIsolated) {
    return <>{children}</>;
  }

  return (
    <>
      <RouteLoader />
      <AnnouncementBar />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <Chatbot />
    </>
  );
}


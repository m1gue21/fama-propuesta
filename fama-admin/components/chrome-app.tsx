"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { DemoBar, RoleNav } from "@/components/chrome";
import { useDemo } from "@/lib/demo";

export function AppChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { role } = useDemo();
  const home = pathname === "/";

  useEffect(() => {
    if (role === "comprador" && pathname.startsWith("/admin")) {
      router.replace("/noches");
    }
  }, [role, pathname, router]);

  return (
    <div className="min-h-dvh">
      <DemoBar />
      {home ? null : <RoleNav />}
      <div className={home ? "" : "pb-28 md:pb-8"}>{children}</div>
    </div>
  );
}

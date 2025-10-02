"use client";

import { SidebarProvider } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import IAppLayoutProps from "./types";
import AppNavbar from "../AppNavbar";
import AppSidebar from "../AppSidebar";

const AppLayout = ({ children, defaultOpen }: IAppLayoutProps) => {
  const pathname = usePathname();
  const hideSidebar = ["/login", "/register"].includes(pathname);

  if (hideSidebar) {
    return <>{children}</>;
  }

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <AppSidebar />
      <main className="w-full">
        <AppNavbar />
        <div className="px-5">{children}</div>
      </main>
    </SidebarProvider>
  );
};

export default AppLayout;

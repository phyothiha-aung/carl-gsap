import type { ReactNode } from "react";
import CourseSidebar from "@/components/CourseSidebar";
import GsapProvider from "@/components/GsapProvider";

export default function CourseLayout({ children }: { children: ReactNode }) {
  return (
    <GsapProvider>
      <div className="grid min-h-screen grid-cols-[280px_minmax(0,1fr)] bg-ink text-text-primary max-[720px]:grid-cols-1">
        <CourseSidebar />
        <main className="min-w-0">{children}</main>
      </div>
    </GsapProvider>
  );
}

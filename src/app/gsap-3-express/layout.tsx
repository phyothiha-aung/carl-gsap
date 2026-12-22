import type { ReactNode } from "react";
import CourseSidebar from "@/components/CourseSidebar";

export default function CourseLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen grid-cols-[280px_minmax(0,1fr)] bg-ink text-text-primary max-[720px]:grid-cols-1">
      <CourseSidebar />
      <main className="min-w-0 p-[clamp(32px,7vw,88px)] max-[720px]:px-6 max-[720px]:pb-14 max-[720px]:pt-8">
        {children}
      </main>
    </div>
  );
}

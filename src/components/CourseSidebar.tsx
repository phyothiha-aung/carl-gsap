"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { courseNavigation } from "@/data/course-navigation";

const courseTitles: Record<string, string> = {
  "gsap-3-express": "GSAP 3 Express",
  "gsap-3-beyond-the-basics": "GSAP 3 Beyond the Basics",
};

export default function CourseSidebar() {
  const pathname = usePathname();
  const normalizedPathname = pathname.replace(/\/$/, "") || "/";
  const courseSlug = normalizedPathname.split("/").filter(Boolean)[0] ?? "";
  const navigation =
    courseNavigation[courseSlug as keyof typeof courseNavigation] ?? [];
  const courseTitle =
    courseTitles[courseSlug] ?? courseSlug.replaceAll("-", " ");

  const activeSectionIndex = navigation.findIndex((section) =>
    section.lessons.some(
      (lesson) => normalizedPathname === lesson.href.replace(/\/$/, ""),
    ),
  );
  const initiallyOpenSection = activeSectionIndex >= 0 ? activeSectionIndex : 0;

  return (
    <aside className="sticky top-0 flex h-screen flex-col overflow-y-auto border-r border-border-subtle bg-sidebar px-5 py-8 max-[720px]:static max-[720px]:h-auto max-[720px]:border-r-0 max-[720px]:border-b max-[720px]:px-4 max-[720px]:py-5">
      <Link
        className="flex flex-col gap-2 px-2.5 pb-7 max-[720px]:pb-4"
        href={`/${courseSlug}`}
      >
        <span className="text-[11px] font-bold tracking-[0.16em] text-accent">
          CARL GSAP
        </span>
        <span className="text-lg font-semibold text-text-primary">
          {courseTitle}
        </span>
      </Link>

      <nav className="flex flex-col gap-2" aria-label="Course lessons">
        {navigation.map((section, sectionIndex) => (
          <details
            className="group text-text-soft"
            key={section.title}
            open={sectionIndex === initiallyOpenSection}
          >
            <summary className="flex cursor-pointer list-none justify-between rounded-lg px-2.5 py-3 text-sm font-semibold hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
              <span>{section.title}</span>
              <span className="text-text-muted group-open:hidden">+</span>
              <span className="hidden text-text-muted group-open:inline">
                −
              </span>
            </summary>
            <ul className="my-1 flex list-none flex-col gap-1 p-0">
              {section.lessons.map((lesson) => {
                const isActive =
                  normalizedPathname === lesson.href.replace(/\/$/, "");

                return (
                  <li key={lesson.href}>
                    <Link
                      className={`block rounded-r-lg border-l-2 px-3 py-2.5 pl-5 text-[13px] leading-normal transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent ${
                        isActive
                          ? "border-accent bg-surface-hover text-text-primary"
                          : "border-transparent text-text-muted hover:border-accent hover:bg-surface-hover hover:text-text-primary"
                      }`}
                      href={lesson.href}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {lesson.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </details>
        ))}
      </nav>
    </aside>
  );
}

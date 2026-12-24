import Link from "next/link";
import { courseNavigation } from "@/data/course-navigation";

const firstLesson = courseNavigation["gsap-3-express"][0].lessons[0];

export default function Gsap3ExpressPage() {
  return (
    <section className="max-w-180 pt-[clamp(24px,8vh,96px)] p-10">
      <p className="text-xs font-bold tracking-[0.16em] text-accent">COURSE</p>
      <h1 className="mt-5 text-[clamp(40px,7vw,72px)] font-semibold leading-[1.05] tracking-[-0.06em]">
        GSAP 3 Express
      </h1>
      <p className="mt-6 max-w-150 text-[17px] leading-[1.7] text-text-muted">
        Build a strong foundation in GSAP, from object tweens to timelines.
        Choose a lesson from the sidebar or start with the first lesson.
      </p>
      <Link
        className="mt-9 inline-flex items-center gap-4.5 rounded-lg bg-accent px-4.5 py-3.25 text-sm font-bold text-sidebar transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        href={firstLesson.href}
      >
        Start the course{" "}
        <span aria-hidden="true" className="text-lg">
          ↗
        </span>
      </Link>
    </section>
  );
}

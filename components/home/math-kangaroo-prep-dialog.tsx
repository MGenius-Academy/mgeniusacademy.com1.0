"use client";

import Image from "next/image";
import { Dialog } from "@base-ui/react/dialog";
import { ArrowUpRightIcon, XIcon } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const mathKangarooPrepPoster = "/images/home/math_kang_2027prep_course.png";

// TODO: replace with the dedicated Math Kangaroo Final Prep Course registration link.
const registrationUrl = siteConfig.enrollUrl;

const schedules = [
  {
    day: "Sunday",
    time: "9:00–10:30 AM",
    dates: "January 24, 31; February 7, 21, 28; March 7",
  },
  {
    day: "Wednesday",
    time: "3:30–5:00 PM",
    dates: "January 27; February 3, 10, 24; March 3, 10",
  },
];

const topics = [
  "Numbers & Patterns",
  "Geometry & Spatial Thinking",
  "Applied Math",
  "Logic & Counting",
  "Challenge Workshop – Advanced contest problems and focused review",
  "Mock Contest & Q&A – Timed practice and final review",
];

const h3 = "text-lg font-bold tracking-[-0.01em] text-[#0F172A]";

export function MathKangarooPrepDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-[#0F172A]/50 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-sm" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 flex max-h-[92dvh] w-[calc(100vw-1.5rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[20px] bg-white shadow-2xl transition duration-200 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-7">
            <Dialog.Title className="text-xl font-extrabold tracking-[-0.02em] text-[#0F172A] sm:text-2xl">
              Math Kangaroo Final Prep Course{" "}
              <span className="text-[#1A43BF]">· Grades 1–5</span>
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close"
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#0F172A] transition-colors hover:border-[#1A43BF] hover:text-[#1A43BF]"
            >
              <XIcon className="size-4" />
            </Dialog.Close>
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:overflow-hidden">
            <div className="bg-slate-50 p-4 sm:p-6 lg:overflow-y-auto">
              <a
                href={mathKangarooPrepPoster}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                title="Open the full-size flyer"
              >
                <Image
                  src={mathKangarooPrepPoster}
                  alt="Math Kangaroo Final Prep Course flyer — Grades 1–5, 6 sessions × 90 minutes, $360, MGenius Academy, Newton, MA"
                  width={1102}
                  height={1427}
                  sizes="(min-width: 1024px) 440px, 100vw"
                  className="h-auto w-full rounded-xl border border-slate-200 shadow-sm"
                />
              </a>
            </div>

            <div className="space-y-7 p-5 text-[15px] leading-relaxed text-slate-700 sm:p-7 lg:overflow-y-auto">
              <Dialog.Description render={<div className="space-y-3" />}>
                <p>
                  Math Kangaroo is coming up! To help students feel confident and well-prepared
                  for the competition, MGenius Academy is offering a{" "}
                  <strong className="text-[#0F172A]">Math Kangaroo Final Prep Course</strong> for
                  Grades 1–5.
                </p>
                <p>
                  Students will be divided into two preparation groups (Grades 1–2 and Grades
                  3–5), with age-appropriate instruction focusing on the official Math Kangaroo
                  syllabus, past contest questions, and essential problem-solving strategies.
                </p>
              </Dialog.Description>

              <section className="space-y-3">
                <h3 className={h3}>Course Details</h3>
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
                  <dt className="font-semibold text-[#0F172A]">Total</dt>
                  <dd>6 sessions, 90 minutes each</dd>
                  <dt className="font-semibold text-[#0F172A]">Tuition</dt>
                  <dd>$360 ($60 per session)</dd>
                  <dt className="font-semibold text-[#0F172A]">Groups</dt>
                  <dd>Grades 1–2 and Grades 3–5</dd>
                </dl>
              </section>

              <section className="space-y-3">
                <h3 className={h3}>Class Schedule (Choose One)</h3>
                <ul className="space-y-2.5">
                  {schedules.map((s) => (
                    <li key={s.day} className="rounded-xl border border-slate-200 px-4 py-3">
                      <p className="font-semibold text-[#0F172A]">
                        {s.day} <span className="text-slate-400">|</span> {s.time}
                      </p>
                      <p className="text-sm text-slate-600">{s.dates}</p>
                    </li>
                  ))}
                </ul>
                <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
                  Please note: There will be no class during the week of February 14.
                </p>
              </section>

              <section className="space-y-3">
                <h3 className={h3}>What Will Students Learn?</h3>
                <p>Our preparation program covers six key areas:</p>
                <ol className="space-y-1.5">
                  {topics.map((topic, i) => (
                    <li key={topic} className="flex gap-3">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-[#FFD84D] text-xs font-bold text-[#0F172A]">
                        {i + 1}
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ol>
                <p>
                  Our goal is to help students strengthen their math skills, develop effective
                  problem-solving strategies, and become more comfortable with the competition
                  format.
                </p>
              </section>

              <section className="space-y-3 rounded-2xl bg-[#1A43BF]/5 p-5">
                <p className="flex flex-wrap items-center gap-3">
                  <span className="font-semibold text-[#0F172A]">Registration Link:</span>
                  <a
                    href={registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#1A43BF] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#15379c]"
                  >
                    Click Here
                    <ArrowUpRightIcon className="size-4" />
                  </a>
                </p>
                <p className="text-sm">
                  You may also use the course registration QR code on the attached flyer to sign
                  up.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className={h3}>Still Need to Register for the Math Kangaroo Competition?</h3>
                <p>
                  MGA is offering late registration assistance from{" "}
                  <strong className="text-[#0F172A]">December 16, 2026, through January 31, 2027</strong>
                  . An additional late fee of $15 applies. You can also scan the competition
                  registration QR code on the flyer.
                </p>
              </section>
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

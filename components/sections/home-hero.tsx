"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRightIcon, ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Container } from "@/components/container";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { btnOutline, btnPrimary, dotGrid } from "@/components/home/styles";
import { siteConfig } from "@/lib/site-config";
import {
  MathKangarooPrepDialog,
  mathKangarooPrepPoster,
} from "@/components/home/math-kangaroo-prep-dialog";

type HeroImage = {
  src: string;
  alt: string;
  href?: string;
  // Open the Math Kangaroo prep course popup instead of navigating.
  popup?: boolean;
  // Fill the frame and crop from the bottom, keeping the top of a tall flyer visible.
  cropTop?: boolean;
};

const heroImages: HeroImage[] = [
  {
    src: mathKangarooPrepPoster,
    alt: "Math Kangaroo Final Prep Course — Grades 1–5, 6 sessions starting January 24, $360, MGenius Academy, Newton, MA",
    popup: true,
    cropTop: true,
  },
  {
    src: "/images/home/nov-day-camp-flyer.png",
    alt: "No School? Let's Build! — MGA STEM Day Camp, Nov 3 & Nov 11, PreK–Grade 4, Newton, MA",
    href: "/mga-camp/day-camps-boston",
    cropTop: true,
  },
  {
    src: "/images/awards_AMC/amc8-2027-flyer.jpg",
    alt: "AMC 8 at MGA — Saturday, January 23, 2027, Grades 8 and below, register by Oct 27",
    href: "/amc-competition",
    cropTop: true,
  },
  {
    src: "/images/home/banner-12.jpg",
    alt: "MGA students building a project together",
    href: "/student-project",
  },
  {
    src: "/images/home/hero_noetic_2026fall.png",
    alt: "Noetic Learning Math Contest 2026 Fall Awards — 41.2% of MGA students on the National Honor Roll, 100% Honorable Mention or higher",
    href: "/boston-stem/math-awards/noetic",
  },
  {
    src: "/images/home/banner-8-1.jpg",
    alt: "MGA students working on a STEM activity",
    href: "/eventnews",
  },
  {
    src: "/images/home/banner0-1-scaled.jpeg",
    alt: "MGA students in a hands-on class",
    href: "/curriculum",
  },
  {
    src: "/images/home/banner-7-1.jpg",
    alt: "MGA students presenting their work",
    href: "/curriculum/engineering-2",
  },
  {
    src: "/images/home/banner-2-2.jpg",
    alt: "MGA students in the Boston classroom",
    href: "/about",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function HomeHero() {
  const reduce = useReducedMotion();
  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease },
        };

  // Parallax as the hero scrolls away: copy drifts up and fades, the carousel
  // lags behind, and the dot grid moves slowest.
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden border-b border-slate-200/80">
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: gridY }}
        className={`pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 lg:block ${dotGrid} [mask-image:linear-gradient(to_left,black,transparent)]`}
      />

      <Container className="relative grid grid-cols-1 items-center gap-12 py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <motion.div
          className="min-w-0 lg:col-span-6"
          style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
        >
          <motion.p
            {...enter(0)}
            className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#1A43BF]"
          >
            <span aria-hidden="true" className="h-[3px] w-8 rounded-full bg-[#E86A3E]" />
            STEM · Math · AI · Engineering — Boston
          </motion.p>

          <motion.h1
            {...enter(0.08)}
            className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] text-balance text-[#0F172A] sm:text-5xl lg:text-[3.6rem]"
          >
            Hands-on learning for K&ndash;G12 students{" "}
            <span className="text-[#1A43BF]">in Boston</span>
          </motion.h1>

          <motion.p
            {...enter(0.16)}
            className="mt-6 max-w-[56ch] text-lg leading-relaxed text-slate-600 text-pretty"
          >
            <strong className="font-semibold text-[#0F172A]">MGA (MGenius Academy)</strong> is a
            leading STEM and Innovation academy in the Boston area. Empowering K&ndash;G12
            students with hands-on STEM education, cutting-edge technology, and small-group
            project-based learning to build the next generation of innovators.
          </motion.p>

          <motion.div {...enter(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.trialFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={btnPrimary}
            >
              Book a Trial Class in Boston Today
              <ArrowUpRightIcon className="size-4" />
            </a>
            <a
              href={siteConfig.enrollUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={btnOutline}
            >
              Enroll Now
            </a>
            <Link
              href="/curriculum"
              className="group inline-flex h-12 items-center gap-1.5 text-[15px] font-semibold text-[#1A43BF]"
            >
              Explore STEM Courses
              <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="min-w-0 lg:col-span-6"
          style={reduce ? undefined : { y: mediaY }}
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, x: 32 },
                animate: { opacity: 1, x: 0 },
                transition: { duration: 0.9, delay: 0.2, ease },
              })}
        >
          <HeroCarousel />
        </motion.div>
      </Container>
    </section>
  );
}

function HeroCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelectedIndex(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api || isPaused || popupOpen) return;
    const id = setInterval(() => api.scrollNext(), 4500);
    return () => clearInterval(id);
  }, [api, isPaused, popupOpen]);

  const current = heroImages[selectedIndex];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="relative">
        {/* Offset blueprint plate behind the photo frame */}
        <div
          aria-hidden="true"
          className="absolute -right-3 -bottom-3 left-6 top-6 rounded-[20px] bg-[#1A43BF] sm:-right-5 sm:-bottom-5"
        />

        <div className="relative rounded-[20px] border border-slate-200/80 bg-white p-2 shadow-[0_24px_60px_-28px_rgba(26,67,191,0.45)]">
          <Carousel opts={{ loop: true }} setApi={setApi} className="w-full">
            <CarouselContent>
              {heroImages.map((image, index) => (
                <CarouselItem key={image.src}>
                  <div className="relative aspect-4/3 overflow-hidden rounded-[14px] bg-slate-100">
                    {/* Blurred copy fills the frame so the full image is never cropped. */}
                    {image.cropTop ? null : (
                      <Image
                        src={image.src}
                        alt=""
                        aria-hidden
                        fill
                        sizes="(min-width: 1024px) 560px, 100vw"
                        className="scale-110 object-cover blur-2xl"
                      />
                    )}
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 560px, 100vw"
                      className={image.cropTop ? "object-cover object-top" : "object-contain"}
                      priority={index === 0}
                    />
                    {image.popup ? (
                      <button
                        type="button"
                        onClick={() => setPopupOpen(true)}
                        aria-label="View Math Kangaroo Final Prep Course details"
                        className="group absolute inset-0 cursor-pointer"
                      >
                        <span className="absolute bottom-4 left-4 inline-flex h-10 items-center gap-1.5 rounded-full bg-white/95 px-4 text-sm font-semibold text-[#0F172A] shadow-sm backdrop-blur-sm transition-transform duration-200 group-hover:-translate-y-0.5 group-active:translate-y-px">
                          Click for Details
                          <ArrowRightIcon className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </span>
                      </button>
                    ) : image.href ? (
                      <Link
                        href={image.href}
                        className="group absolute bottom-4 left-4 inline-flex h-10 items-center gap-1.5 rounded-full bg-white/95 px-4 text-sm font-semibold text-[#0F172A] shadow-sm backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-px"
                      >
                        Click to Explore
                        <ArrowRightIcon className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </Link>
                    ) : null}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <div className="flex items-center gap-4 px-2 pt-3 pb-1">
            <p className="min-w-0 flex-1 truncate text-sm text-slate-600" aria-live="polite">
              {current?.alt}
            </p>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => api?.scrollPrev()}
                className="flex size-9 items-center justify-center rounded-full border border-slate-200 text-[#0F172A] transition-colors hover:border-[#1A43BF] hover:text-[#1A43BF] active:translate-y-px"
              >
                <ChevronLeftIcon className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => api?.scrollNext()}
                className="flex size-9 items-center justify-center rounded-full border border-slate-200 text-[#0F172A] transition-colors hover:border-[#1A43BF] hover:text-[#1A43BF] active:translate-y-px"
              >
                <ChevronRightIcon className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <MathKangarooPrepDialog open={popupOpen} onOpenChange={setPopupOpen} />

      <div className="mt-8 flex items-center justify-center gap-1">
        {heroImages.map((image, index) => (
          <button
            key={image.src}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === selectedIndex}
            onClick={() => api?.scrollTo(index)}
            className="flex h-8 items-center px-1"
          >
            <span
              className={`block h-1 rounded-full transition-all duration-300 ${
                index === selectedIndex ? "w-8 bg-[#0F172A]" : "w-4 bg-[#0F172A]/20"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

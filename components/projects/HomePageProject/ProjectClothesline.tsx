"use client";

import { Fragment, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import ProjectBadge from "@/components/projects/ProjectBadge";
import { projects as PROJECTS } from "@/types/projects";
import { fluidPx } from "@/lib/fluid";

// Shape of each string in px: it hangs from STRING_TOP and dips STRING_SAG in the middle.
const STRING_TOP = 8;
const STRING_SAG = 36;
const STRING_HEIGHT = STRING_TOP + STRING_SAG + 4;
// A line holds at most this many photos.
const PER_LINE = 5;
// Phones show this many at a time; the rest of the line is a swipe away.
const PER_PHONE_SCREEN = 3;
// Four bulbs per photo puts them either side of each clip, never underneath one.
const BULBS_PER_PHOTO = 4;
const TILTS = [-3, 2.5, -2, 3.5, 2, -3.5, 3, -2.5];

type Project = (typeof PROJECTS)[number];

// The order the photos hang in, five to a line. Any project not listed follows at the end.
const ORDER = [
  "cold-email-python-orbit",
  "greenpeb",
  "orbitaim-smtp-server",
  "news-scraper-lead-engine",
  "orbit-python-data",
  "orbitaim-workflows",
  "llm-verse",
  "deep-research-agentic",
  "memory-verse",
  "storage-verse",
];
const rank = (p: Project) => {
  const i = ORDER.indexOf(p.id);
  return i === -1 ? ORDER.length : i;
};
const ORDERED = [...PROJECTS].sort((a, b) => rank(a) - rank(b));

/** Height of the string at position t (0 = left end, 1 = right end). */
const stringY = (t: number) => STRING_TOP + 4 * STRING_SAG * t * (1 - t);

function LightString({ bulbs }: { bulbs: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0">
      <svg
        className="block w-full"
        height={STRING_HEIGHT}
        viewBox={`0 0 100 ${STRING_HEIGHT}`}
        preserveAspectRatio="none"
      >
        <path
          d={`M0 ${STRING_TOP} Q50 ${STRING_TOP + 2 * STRING_SAG} 100 ${STRING_TOP}`}
          fill="none"
          stroke="var(--suit-brown, #513720)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {Array.from({ length: bulbs }, (_, i) => {
        const t = (i + 0.5) / bulbs;
        return (
          <span
            key={i}
            className="cl-bulb"
            style={{
              left: `${t * 100}%`,
              top: stringY(t),
              // Half a blink apart, so every other bulb is lit.
              animationDelay: `${(i % 2) * -0.8}s`,
            }}
          />
        );
      })}
    </div>
  );
}

/** A length of twine: a brown line with lighter dashes so it looks twisted. */
function Twine({ d }: { d: string }) {
  return (
    <>
      <path d={d} stroke="#6E4A2A" strokeWidth="1.6" strokeLinecap="round" />
      <path d={d} stroke="#C59A68" strokeWidth="0.7" strokeDasharray="1.4 1.8" />
    </>
  );
}

/**
 * Thread tied through a hole in the card and through the hole in the tag. One strand
 * is drawn behind the tag and one in front, so it reads as passing through.
 */
function Thread({ layer }: { layer: "back" | "front" }) {
  const front = layer === "front";
  return (
    <svg
      aria-hidden
      className={front ? "cl-thread cl-thread-front" : "cl-thread"}
      viewBox="0 0 22 36"
      fill="none"
    >
      {front ? (
        <>
          {/* The hole punched in the card, drawn over the back strand's end. */}
          <circle cx="14" cy="14" r="2.8" fill="#4A3524" stroke="#C9A46F" strokeWidth="1.3" />
          <Twine d="M14 14C20 19 17.5 31 10.45 34.5" />
          {/* The knot. */}
          <circle cx="14.2" cy="14.3" r="1.5" fill="#6E4A2A" />
        </>
      ) : (
        <Twine d="M14 14C7.5 17 5 27 10.45 34.5" />
      )}
    </svg>
  );
}

function Photo({ project }: { project: Project }) {
  const badges = project.tags.filter((tag) => tag.type === "badge");
  return (
    <Link
      href={project.href || `/projects/${project.id}`}
      // Only a photo with a hanging tag needs the deeper top edge on phones and tablets.
      className={badges.length ? "cl-photo cl-photo-tagged" : "cl-photo"}
    >
      <span aria-hidden className="cl-clip" />
      <span
        className="relative block aspect-[4/3] w-full overflow-hidden"
        style={{ background: "var(--proj-sand, #EDE0CC)" }}
      >
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(max-width: 768px) 33vw, 20vw"
          className="object-cover"
        />
      </span>
      {/* The caption is only as tall as its words, so no photo carries empty space under its name. */}
      <span className="mt-2 flex flex-col gap-1 md:mt-2.5 lg:gap-0">
        <span
          className="line-clamp-4 text-center font-mono text-[10px] font-semibold leading-[1.35] tracking-tight lg:line-clamp-2 lg:min-h-[2.7em] lg:text-[length:var(--name-size)]"
          style={
            {
              "--name-size": fluidPx(13),
              color: "var(--proj-ink, #1E0E04)",
            } as React.CSSProperties
          }
        >
          {project.name}
        </span>
        {/* Phones show the name alone: three photos across leave no room for a second line of words. */}
        <span
          className="line-clamp-3 text-center text-[9px] leading-[1.25] max-md:hidden lg:block lg:truncate lg:text-[clamp(0.6875rem,0.349rem_+_0.4231vw,0.825rem)]"
          style={{ color: "var(--proj-bark-3, #9A6A48)" }}
        >
          {project.category}
        </span>
      </span>
      {badges.map((tag) => (
        <Fragment key={tag.label}>
          <Thread layer="back" />
          <ProjectBadge
            label={tag.label}
            className="cl-tag py-[3px] pl-1.5 text-[7px] tracking-tight lg:py-1 lg:pl-2 lg:text-[9px] lg:tracking-normal"
          />
          <Thread layer="front" />
        </Fragment>
      ))}
    </Link>
  );
}

function Line({ items, offset }: { items: Project[]; offset: number }) {
  const columns = Math.max(items.length, PER_PHONE_SCREEN);
  const stripRef = useRef<HTMLDivElement>(null);

  // On a phone, start on the middle photos rather than the first ones.
  useLayoutEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const center = () => {
      strip.scrollLeft = (strip.scrollWidth - strip.clientWidth) / 2;
    };
    center();
    // Centre again once fonts and images have settled the layout.
    const frame = requestAnimationFrame(center);
    window.addEventListener("load", center);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("load", center);
    };
  }, []);

  return (
    // Only this strip scrolls sideways: overscroll-x-contain stops a swipe from moving the page.
    <div ref={stripRef} className="hide-scrollbar snap-x snap-mandatory scroll-px-2 overflow-x-auto overflow-y-hidden overscroll-x-contain px-2 pb-8 pt-6">
      {/* On a phone the line is wider than the screen, so that three photos fill it. */}
      <div
        className="relative w-[var(--phone-width)] md:w-full"
        style={
          {
            "--phone-width": `${(columns / PER_PHONE_SCREEN) * 100}%`,
          } as React.CSSProperties
        }
      >
        <LightString bulbs={columns * BULBS_PER_PHOTO} />
        <ul
          className="grid items-start"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {items.map((project, i) => (
            <li
              key={project.id}
              className="flex snap-start justify-center px-1 lg:px-4"
              style={{ paddingTop: stringY((i + 0.5) / columns) + 18 }}
            >
              <div
                className="cl-hang w-full max-w-[280px]"
                style={
                  {
                    "--tilt": `${TILTS[(offset + i) % TILTS.length]}deg`,
                    animationDelay: `${(offset + i) * -0.9}s`,
                  } as React.CSSProperties
                }
              >
                <Photo project={project} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** All projects as photos clipped to strings of lights, up to five to a line. */
export default function ProjectClothesline() {
  const lines = Array.from(
    { length: Math.ceil(ORDERED.length / PER_LINE) },
    (_, i) => ORDERED.slice(i * PER_LINE, (i + 1) * PER_LINE),
  );

  return (
    // On phones the lines run edge to edge (cancelling the section's side padding), which
    // gives each photo more width and lets the next one peek in from the screen edge.
    <div className="-mx-[clamp(1.25rem,4vw,4.5rem)] flex flex-col md:mx-0">
      {lines.map((items, i) => (
        <Line key={items[0].id} items={items} offset={i * PER_LINE} />
      ))}
      <p
        className="text-center text-xs md:hidden"
        style={{ color: "var(--proj-bark-3, #9A6A48)" }}
      >
        Swipe a line to see more
      </p>
    </div>
  );
}

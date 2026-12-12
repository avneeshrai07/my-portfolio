/** Microsoft's four squares. */
function MicrosoftLogo() {
  return (
    <svg aria-hidden viewBox="0 0 21 21" className="size-[1.15em] shrink-0">
      <path fill="#F25022" d="M0 0h10v10H0z" />
      <path fill="#7FBA00" d="M11 0h10v10H11z" />
      <path fill="#00A4EF" d="M0 11h10v10H0z" />
      <path fill="#FFB900" d="M11 11h10v10H11z" />
    </svg>
  );
}

/**
 * The Open Source Initiative's keyhole. The shape, outline included, spans x 5.5–311.5 and
 * y 1.5–298, so the square view box leaves a few units spare on every side. A box that
 * hugs the outline clips its outermost pixels, and `overflow-visible` covers any rounding.
 */
function OpenSourceLogo() {
  return (
    <svg
      aria-hidden
      viewBox="-0.5 -9.3 318 318"
      className="size-[1.4em] shrink-0 overflow-visible"
    >
      <path
        fill="#4CA435"
        stroke="#24521D"
        strokeWidth="16"
        strokeLinejoin="round"
        d="M107 290A145 145 0 1 1 210 290L176 204A52 52 0 1 0 141 204Z"
      />
    </svg>
  );
}

// Words wrapped in `project-tag-extra` are dropped on phones, where the card is narrow.
const TAGS: Record<
  string,
  { logo: React.ReactNode; text: React.ReactNode; className: string }
> = {
  "Open Source Library": {
    logo: <OpenSourceLogo />,
    text: (
      <>
        Open Source<span className="project-tag-extra"> Library</span>
      </>
    ),
    className: "",
  },
  "In Microsoft Store": {
    logo: <MicrosoftLogo />,
    text: (
      <>
        <span className="project-tag-extra">In </span>Microsoft Store
      </>
    ),
    className: "project-tag-store",
  },
};

/** The tag shown for a project's `badge` tags, such as "Open Source Library". */
export default function ProjectBadge({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  const tag = TAGS[label];

  return (
    <span
      className={`project-tag inline-flex items-center gap-[0.5em] whitespace-nowrap font-semibold leading-none ${tag?.className ?? ""} ${className}`}
    >
      {tag?.logo}
      <span>{tag?.text ?? label}</span>
      <span aria-hidden className="project-tag-hole" />
    </span>
  );
}

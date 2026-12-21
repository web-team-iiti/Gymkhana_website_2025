import Link from "next/link";
import TypeWriter from "@/animations/TypeWriter";

// "Section heading" component: 37/43 bold title with an optional link on the right.
// typewriter: keep the typing animation the old section headings had.
export default function SectionHeading({ title, href, linkText, eyebrow, id, className = "", typewriter = false }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-4 ${className}`}>
      <div>
        {eyebrow && <p className="eyebrow mb-2 text-brand">{eyebrow}</p>}
        <h2 id={id} className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-[2.3rem] sm:leading-[2.7rem]">
          {typewriter ? <TypeWriter text={title} speed={55} cursorClassName="bg-brand" /> : title}
        </h2>
      </div>
      {href && (
        <Link href={href} className="text-link">
          {linkText} <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}

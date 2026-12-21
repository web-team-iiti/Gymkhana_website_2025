import Image from "next/image";
import { IoMailOutline, IoLogoLinkedin } from "react-icons/io5";
import PageBanner from "@/components/ui/PageBanner";
import Reveal from "@/components/motion/Reveal";
import SecretariesRail from "@/components/members/SecretariesRail";
import { getOfficeBearers } from "@/config/directory";

export const metadata = { title: "Members | Student's Gymkhana, IIT Indore" };

// Office bearers come from the office_bearers table
// (db/migrations/20261221_clubs_and_office_bearers.sql).
export const revalidate = 60;

const isRemote = (src) => /^https?:\/\//i.test(src || "");

export default async function MembersPage() {
  const { president: p, secretaries } = await getOfficeBearers();
  return (
    <main className="bg-white text-ink">
      <PageBanner
        crumbs={[{ label: "Members" }]}
        title="Gymkhana members"
        intro="The President and General Secretaries elected to run the Student's Gymkhana for this year."
      />

      {/* 21 A: President spotlight, portrait with quote */}
      {p && (
      <section className="container-site py-16 md:py-20">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
          <Reveal className="relative">
            <div className="absolute -left-3 -top-3 h-full w-full rounded-2xl border-2 border-brand/25" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-placeholder shadow-xl">
              {p.img && <Image src={p.img} alt={p.name} fill priority unoptimized={isRemote(p.img)} sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />}
            </div>
          </Reveal>
          <div>
            <Reveal delay={0.05}><p className="eyebrow">{[p.role, p.org].filter(Boolean).join(" · ")}</p></Reveal>
            <Reveal delay={0.12}><h2 className="mt-3 text-4xl font-bold tracking-tight text-ink md:text-5xl">{p.name}</h2></Reveal>
            <Reveal delay={0.2}>
              {p.quote ? (
                <blockquote className="relative mt-8 border-l-4 border-brand pl-6 text-xl leading-relaxed text-ink/90 md:text-2xl">
                  <span aria-hidden="true" className="absolute -left-1 -top-8 select-none text-7xl leading-none text-brand/15">&ldquo;</span>
                  {p.quote}
                  {p.quoteBy && (
                    <footer className="mt-4 text-sm font-semibold not-italic text-muted md:text-base">&mdash; {p.quoteBy}</footer>
                  )}
                </blockquote>
              ) : (
                <p className="mt-8 border-l-4 border-brand pl-6 text-xl leading-relaxed text-ink/90 md:text-2xl">{p.summary}</p>
              )}
            </Reveal>
            <Reveal delay={0.28} className="mt-8 flex flex-wrap gap-3">
              {p.email && <a href={`mailto:${p.email}`} className="btn btn-primary"><IoMailOutline /> Write to the President</a>}
              {p.linkedin && <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary"><IoLogoLinkedin /> LinkedIn</a>}
            </Reveal>
          </div>
        </div>
      </section>
      )}

      {/* 22 D: General Secretaries, auto-scrolling portrait rail */}
      <section className="border-t border-line bg-pale/60 py-16 md:py-20">
        <div className="container-site">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Office bearers</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">General Secretaries</h2>
            </div>
            <p className="max-w-md text-muted">Each secretary leads one portfolio. Write to them directly about anything in their area.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <SecretariesRail people={secretaries} />
          </Reveal>
        </div>
      </section>
    </main>
  );
}

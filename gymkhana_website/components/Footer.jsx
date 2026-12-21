import React from "react";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

// Footer (Figma "Footer option B"): blue call-to-action band, then a light footer.
const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Councils", href: "/#councils" },
      { label: "Clubs", href: "/club/technical" },
      { label: "Events", href: "/events" },
      { label: "IBCC", href: "/ibcc/leaderboard" },
    ],
  },
  {
    title: "Gymkhana",
    links: [
      { label: "Members", href: "/members" },
      { label: "Constitution", href: "/constitution" },
      { label: "Dev team", href: "/dev-team" },
      { label: "Portal login", href: "/login" },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/iitindore/", external: true },
      { label: "LinkedIn", href: "https://www.linkedin.com/school/iit-indore/", external: true },
      { label: "Facebook", href: "https://www.facebook.com/iitindore/", external: true },
      { label: "X (Twitter)", href: "https://twitter.com/IITIOfficial", external: true },
    ],
  },
];

const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/iitindore/", Icon: FaInstagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/school/iit-indore/", Icon: FaLinkedinIn },
  { label: "Facebook", href: "https://www.facebook.com/iitindore/", Icon: FaFacebookF },
  { label: "X (Twitter)", href: "https://twitter.com/IITIOfficial", Icon: FaXTwitter },
];

const MAPS_URL =
  "https://www.google.com/maps/place/Indian+Institute+of+Technology+Indore/@22.5203748,75.9201363,15z";

const Footer = () => (
  <footer className="w-full bg-white text-ink">
    {/* CTA band */}
    <div className="container-site pt-14">
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-brand to-navy px-7 py-10 text-white shadow-[0_24px_48px_-24px_rgba(7,35,75,0.6)] sm:px-14 sm:py-12">
        <span aria-hidden="true" className="absolute -right-16 -top-40 h-[26rem] w-[26rem] rounded-full bg-white/[0.07]" />
        <span aria-hidden="true" className="absolute -bottom-24 right-16 h-64 w-64 rounded-full border-2 border-white/15" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="eyebrow text-[#bcd5f4]">Get involved</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-[2.4rem] sm:leading-[2.9rem]">
              Have an idea for campus life?
            </h2>
            <p className="mt-2 max-w-xl text-[15px] leading-6 text-[#bcd5f4] sm:text-base">
              Pitch a club, an event or a fix. The Gymkhana reads every message.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn rounded-full bg-white text-sm text-navy hover:bg-pale">
              Contact the Gymkhana <span aria-hidden="true">→</span>
            </Link>
            <Link href="/contact" className="btn btn-on-dark rounded-full text-sm">
              Start a club
            </Link>
          </div>
        </div>
      </div>
    </div>

    {/* Light footer */}
    <div className="container-site py-14">
      <div className="grid gap-10 border-b border-line pb-10 md:grid-cols-[1.9fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <img src="/logo.png" alt="" className="h-14 w-14 rounded-full border border-line bg-white object-contain p-1" />
            <div>
              <h2 className="text-xl font-bold leading-snug text-navy">Students&apos; Gymkhana · IIT Indore</h2>
              <p className="text-sm text-muted">Clubs, councils and campus life.</p>
            </div>
          </div>
          <address className="mt-5 text-sm not-italic leading-6 text-muted">
            Khandwa Road, Simrol, Indore
            <br />
            Madhya Pradesh 453552, India
          </address>
          <a href="mailto:studentgym@iiti.ac.in" className="mt-2 block text-sm font-semibold text-brand hover:underline underline-offset-4">
            studentgym@iiti.ac.in
          </a>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {SOCIAL.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-pale text-navy transition-colors hover:border-brand hover:bg-brand hover:text-white"
              >
                <Icon size={15} aria-hidden="true" />
              </a>
            ))}
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 text-sm font-semibold text-brand hover:underline underline-offset-4"
            >
              Get directions <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="eyebrow text-brand">{col.title}</h2>
            <ul className="mt-4 space-y-2.5 text-[15px] font-medium text-ink">
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.external ? (
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-brand hover:underline underline-offset-4">
                      {l.label} <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <Link href={l.href} className="hover:text-brand hover:underline underline-offset-4">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="flex flex-col gap-3 pt-6 text-xs tracking-wide text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Students&apos; Gymkhana, IIT Indore</p>
        <p>
          A student-led initiative <span aria-hidden="true">·</span>{" "}
          <a href="https://www.iiti.ac.in/" target="_blank" rel="noopener noreferrer" className="hover:text-brand hover:underline underline-offset-4">
            Indian Institute of Technology Indore <span aria-hidden="true">↗</span>
          </a>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;

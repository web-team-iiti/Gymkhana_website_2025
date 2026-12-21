import React from "react";
import PageBanner from "@/components/ui/PageBanner";
import Reveal from "@/components/motion/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import CopyAddress from "@/components/contact/CopyAddress";

// Redesign: Contact. Details + message form (Figma "Contact details" option B)
// and a full-width map with a floating address card ("Map and visit" option A).
export const metadata = {
  title: "Contact - Students' Gymkhana, IIT Indore",
};

const MAPS_URL =
  "https://www.google.com/maps/place/Indian+Institute+of+Technology+Indore/@22.5203748,75.9201363,15z";
const ADDRESS = "Indian Institute of Technology Indore, Khandwa Road, Simrol, Indore, Madhya Pradesh 453552";

const DETAILS = [
  { label: "General inbox", value: "studentgym@iiti.ac.in", href: "mailto:studentgym@iiti.ac.in", mark: "@" },
  { label: "President", value: "president.sg@iiti.ac.in", href: "mailto:president.sg@iiti.ac.in", mark: "P" },
  { label: "Website", value: "www.iiti.ac.in", href: "https://www.iiti.ac.in/", mark: "W", external: true },
  { label: "Address", value: "Khandwa Road, Simrol, Indore, MP 453552", href: MAPS_URL, mark: "A", external: true },
];

const ContactPage = () => (
  <div className="min-h-screen bg-white text-ink">
    <PageBanner
      crumbs={[{ label: "Contact" }]}
      title="Contact the Gymkhana"
      intro="Reach the student executive, or visit the Gymkhana office on the Simrol campus."
    />

    <div className="container-site grid gap-8 py-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <Reveal className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy to-[#1a3a6e] p-8 text-white sm:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.35),transparent_70%)]" />
        <h2 className="relative text-[1.75rem] font-bold tracking-tight">Talk to the Gymkhana</h2>
        <ul className="relative mt-7 flex flex-col gap-5">
          {DETAILS.map((d) => (
            <li key={d.label}>
              <a
                href={d.href}
                {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center gap-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-sm font-extrabold transition-colors group-hover:bg-white group-hover:text-navy">
                  {d.mark}
                </span>
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#bcd5f4]">{d.label}</span>
                  <span className="block text-[15px] font-medium transition-transform duration-200 group-hover:translate-x-1">{d.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.08}>
        <ContactForm />
      </Reveal>
    </div>

    {/* Full-width map with floating address card */}
    <section aria-label="Location" className="relative h-[480px] w-full overflow-hidden border-t border-line bg-placeholder md:h-[540px]">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.568700076758!2d75.92073487604535!3d22.52035963488053!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962efcccbce7145%3A0x784e8cb69818596b!2sIIT%20Indore!5e0!3m2!1sen!2sin!4v1708450000000!5m2!1sen!2sin"
        className="absolute inset-0 h-full w-full grayscale-[35%]"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="IIT Indore location"
      />
      <div className="container-site pointer-events-none relative flex h-full items-start pt-10 md:items-center md:pt-0">
        <Reveal className="pointer-events-auto w-full max-w-[25rem] rounded-2xl bg-white p-7 shadow-[0_20px_50px_rgba(7,35,75,0.18)]">
          <p className="eyebrow text-brand">Visit us</p>
          <h2 className="mt-1 text-[1.6rem] font-bold tracking-tight">Gymkhana office</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{ADDRESS}</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary rounded-lg">
              Get directions <span aria-hidden="true">↗</span>
            </a>
            <CopyAddress text={ADDRESS} />
          </div>
        </Reveal>
      </div>
    </section>
  </div>
);

export default ContactPage;

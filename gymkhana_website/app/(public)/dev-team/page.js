import Link from "next/link";
import PageBanner from "@/components/ui/PageBanner";
import Reveal from "@/components/motion/Reveal";
import DevCard from "@/components/dev-team/DevCard";

export const metadata = { title: "Dev team | Student's Gymkhana, IIT Indore" };

const TEAM = [
  {
    name: "Abhishek Kumar Verma",
    role: "Lead Developer",
    githubUser: "abhishekverma9",
    github: "https://github.com/abhishekverma9",
    linkedin: "https://www.linkedin.com/in/abhishek-verma-900178329",
    email: "cse240001005@iiti.ac.in",
  },
  {
    name: "Devanshi Mahto",
    role: "Developer",
    githubUser: "Devanshi-Mahto",
    github: "https://github.com/Devanshi-Mahto",
  },
];

export default function DevTeamPage() {
  return (
    <main className="bg-white text-ink">
      <PageBanner
        crumbs={[{ label: "Dev team" }]}
        title="Meet the dev team"
        intro="The people who build and run the Student's Gymkhana portal, from the public site to the council dashboards."
      />
      <section className="container-site py-16 md:py-20">
        <div className="flex flex-wrap justify-center gap-8 md:gap-10">
          {TEAM.map((m, i) => <DevCard key={m.name} member={m} index={i} />)}
        </div>
        <Reveal className="mx-auto mt-16 max-w-2xl rounded-xl border border-line bg-pale p-6 text-center">
          <p className="font-semibold text-ink">Want to help build the portal?</p>
          <p className="mt-1 text-sm text-muted">Found a bug or have an idea? Write to the Gymkhana and it will reach the team.</p>
          <Link href="/contact" className="btn btn-primary mt-4">Get in touch</Link>
        </Reveal>
      </section>
    </main>
  );
}

"use client";
import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useReducedMotion } from "@/animations/useReducedMotion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

// Figma "Dev team" option A, with the motion the user asked for: cards rise in
// one after another, tilt toward the pointer, and the avatar ring spins on hover.
export default function DevCard({ member, index }) {
  const reduce = useReducedMotion();
  const [imgOk, setImgOk] = useState(Boolean(member.githubUser));
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 220, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 220, damping: 20 });

  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  const initials = member.name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
  const links = [
    member.github && { href: member.github, label: "GitHub", icon: FaGithub, external: true },
    member.linkedin && { href: member.linkedin, label: "LinkedIn", icon: FaLinkedin, external: true },
    member.email && { href: `mailto:${member.email}`, label: "Email", icon: FaEnvelope },
  ].filter(Boolean);

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 900 }}
      className="w-full max-w-[320px]"
    >
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="group relative overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
      >
        <div className="relative h-36 overflow-hidden bg-navy">
          <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:18px_18px] transition-transform duration-[1.2s] group-hover:scale-110" />
          <div className="absolute inset-x-0 bottom-0 flex h-1">
            {["bg-snt", "bg-acad", "bg-sports", "bg-cult", "bg-alumni"].map((c) => <span key={c} className={`${c} flex-1`} />)}
          </div>
        </div>
        <div className="relative -mt-14 flex justify-center" style={{ transform: "translateZ(40px)" }}>
          <div className="relative h-28 w-28">
            <span aria-hidden="true" className="absolute -inset-1 rounded-full bg-[conic-gradient(from_0deg,#164da0,#1f7a4d,#a66a00,#b33a3a,#6b3fa0,#164da0)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-[spin_3s_linear_infinite]" />
            <div className="relative grid h-28 w-28 place-items-center overflow-hidden rounded-full border-4 border-white bg-pale text-3xl font-bold text-brand">
              {imgOk ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`https://github.com/${member.githubUser}.png?size=224`} alt="" className="h-full w-full object-cover" onError={() => setImgOk(false)} />
              ) : (
                initials
              )}
            </div>
          </div>
        </div>
        <div className="px-6 pb-6 pt-4 text-center" style={{ transform: "translateZ(24px)" }}>
          <h3 className="text-xl font-semibold text-ink">{member.name}</h3>
          <p className="mt-1 text-sm font-medium text-brand">{member.role}</p>
          {member.focus && <p className="mt-3 text-sm leading-relaxed text-muted">{member.focus}</p>}
          <div className="mt-5 flex justify-center gap-2 border-t border-line pt-5">
            {links.map(({ href, label, icon: Icon, external }, i) => (
              <motion.a
                key={label}
                href={href}
                aria-label={`${member.name} on ${label}`}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 + 0.35 + i * 0.07 }}
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-[#fff]"
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

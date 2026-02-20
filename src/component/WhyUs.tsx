import { GlassCard } from "./GlassCard";
import { motion } from "framer-motion";
import { useReveal } from "../hook/useReveal";
import { Container } from "./Container";

export function WhyUs() {
  const { setEl, visible } = useReveal<HTMLElement>();

  const items = [
    { t: "Retour garanti", s: "Fenêtre temporelle sécurisée, supervision continue." },
    { t: "Service luxe", s: "Concierge dédié, parcours optimisés, discrétion." },
    { t: "Protocoles stricts", s: "Briefing, zones autorisées, extraction d’urgence." },
  ];

  return (
    <section id="whyus" ref={setEl} className="py-16 sm:py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="text-xs text-amber-300/80 tracking-wide">GARANTIES</div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">Une agence, des standards</h2>
          <p className="mt-3 text-white/70">Voyagez l’esprit tranquille : sécurité, confort, discrétion.</p>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((it) => (
            <GlassCard key={it.t} className="p-6">
              <div className="text-lg font-semibold">{it.t}</div>
              <div className="mt-2 text-sm text-white/70 leading-relaxed">{it.s}</div>
            </GlassCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
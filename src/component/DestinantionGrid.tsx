import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { DESTINATIONS, type Destination } from "../data/destination";
import { Container } from "./Container";

import { DestinationDialog } from "./DestinationDialogue";
import { useReveal } from "../hook/useReveal";
import { GlassCard } from "./GlassCard";


export function DestinationGrid() {
  const { setEl, visible } = useReveal<HTMLElement>();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Destination | null>(null);

  const cards = useMemo(() => DESTINATIONS, []);

  function openDest(d: Destination) {
    setSelected(d);
    setOpen(true);
  }

  useEffect(() => {
  function onOpen(e: Event) {
    const ce = e as CustomEvent<string>;
    const id = ce.detail;
    const d = cards.find((x) => x.id === id);
    if (d) openDest(d);
  }
  window.addEventListener("open-destination", onOpen as EventListener);
  return () => window.removeEventListener("open-destination", onOpen as EventListener);
}, [cards]);
  return (
    <section id="destinations" ref={setEl} className="py-16 sm:py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="text-xs text-amber-300/80 tracking-wide">DESTINATIONS</div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">Choisissez votre époque</h2>
          <p className="mt-3 text-white/70">
            Trois expériences iconiques — designées comme des séjours premium, guidés et sécurisés.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {cards.map((d) => (
            <button key={d.id} onClick={() => openDest(d)} className="text-left group">
              <GlassCard className="overflow-hidden">
                <div className="relative h-52">
                  <img src={d.image} alt={d.title} className="h-full w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-xs text-white/70">{d.eraLabel}</div>
                    <div className="mt-1 text-xl font-semibold">{d.title}</div>
                  </div>
                </div>

                <div className="p-4">
                  <p className="text-sm text-white/70 leading-relaxed">{d.tagline}</p>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm font-semibold text-amber-300/90">
                      Dès {d.priceFromEUR.toLocaleString("fr-FR")}€
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70 group-hover:bg-white/10">
                      Explorer
                    </div>
                  </div>
                </div>
              </GlassCard>
            </button>
          ))}
        </div>

        <DestinationDialog destination={selected} open={open} onClose={() => setOpen(false)} />
      </Container>
    </section>
  );
}
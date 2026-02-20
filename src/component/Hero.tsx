import { motion } from "framer-motion";
import { Container } from "./Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Vidéo background optionnelle : mets un fichier public/videos/hero.mp4 */}
      <div className="absolute inset-0 opacity-35">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/ChatGPT Image 20 févr. 2026, 13_55_39.png"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
      </div>

      <Container>
        <div className="relative py-20 sm:py-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
              Voyages temporels premium — sécurité & discrétion
            </div>

            <h1 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-tight">
              Voyagez dans le temps, <span className="text-amber-300/90">avec élégance.</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed">
              Trois destinations iconiques. Un concierge IA. Une expérience immersive et personnalisée,
              pensée comme un service de luxe.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a
                href="#destinations"
                className="rounded-2xl border border-amber-400/25 bg-amber-500/25 px-5 py-3 text-sm hover:bg-amber-500/35"
              >
                Découvrir les destinations
              </a>
              <a
                href="#whyus"
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm hover:bg-white/10"
              >
                Pourquoi nous ?
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3 max-w-xl">
              {[
                ["Retour garanti", "Fenêtre sécurisée"],
                ["Service luxe", "Concierge 24/7"],
                ["Discrétion", "Protocoles stricts"],
              ].map(([t, s]) => (
                <div key={t} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="text-sm font-semibold">{t}</div>
                  <div className="text-xs text-white/60 mt-1">{s}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
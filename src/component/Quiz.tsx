import { useMemo, useState } from "react";
import { Container } from "./Container";

import { GlassCard } from "./GlassCard";
import { DESTINATIONS, type DestinationId } from "../data/destination";

type Answer = { label: string; score: Partial<Record<DestinationId, number>> };

const QUESTIONS: { q: string; answers: Answer[] }[] = [
  {
    q: "Quel type d’expérience recherchez-vous ?",
    answers: [
      { label: "Culturelle et artistique", score: { "paris-1889": 2, "florence-1504": 2 } },
      { label: "Aventure et nature", score: { "cretace-65m": 3 } },
      { label: "Élégance et raffinement", score: { "paris-1889": 3, "florence-1504": 2 } },
    ],
  },
  {
    q: "Votre période préférée ?",
    answers: [
      { label: "XIXe–XXe siècle", score: { "paris-1889": 3 } },
      { label: "Temps anciens / origines", score: { "cretace-65m": 3 } },
      { label: "Renaissance", score: { "florence-1504": 3 } },
    ],
  },
  {
    q: "Vous préférez :",
    answers: [
      { label: "L’effervescence urbaine", score: { "paris-1889": 2 } },
      { label: "La nature sauvage", score: { "cretace-65m": 2 } },
      { label: "Art & architecture", score: { "florence-1504": 2, "paris-1889": 1 } },
    ],
  },
  {
    q: "Votre activité idéale :",
    answers: [
      { label: "Monuments & panorama", score: { "paris-1889": 2 } },
      { label: "Observer la faune", score: { "cretace-65m": 2 } },
      { label: "Musées & ateliers", score: { "florence-1504": 2 } },
    ],
  },
];

export function Quiz() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<DestinationId, number>>({
    "paris-1889": 0,
    "cretace-65m": 0,
    "florence-1504": 0,
  });

  const done = step >= QUESTIONS.length;

  const winner = useMemo(() => {
    const entries = Object.entries(scores) as [DestinationId, number][];
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0]?.[0] ?? "paris-1889";
  }, [scores]);

  const winnerData = useMemo(() => DESTINATIONS.find((d) => d.id === winner)!, [winner]);

  function pick(a: Answer) {
    setScores((prev) => {
      const next = { ...prev };
      (Object.keys(a.score) as DestinationId[]).forEach((k) => {
        next[k] += a.score[k] ?? 0;
      });
      return next;
    });
    setStep((s) => s + 1);
  }

  function reset() {
    setStep(0);
    setScores({ "paris-1889": 0, "cretace-65m": 0, "florence-1504": 0 });
  }

  return (
    <section id="quiz" className="py-16 sm:py-20">
      <Container>
        <div className="max-w-2xl">
          <div className="text-xs text-amber-300/80 tracking-wide">PERSONNALISATION</div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">Quel voyage est fait pour vous ?</h2>
          <p className="mt-3 text-white/70">4 questions, une recommandation premium.</p>
        </div>

        <div className="mt-8 max-w-2xl">
          <GlassCard className="p-6">
            {!done ? (
              <>
                <div className="text-xs text-white/60">Question {step + 1} / {QUESTIONS.length}</div>
                <div className="mt-2 text-lg font-semibold">{QUESTIONS[step].q}</div>

                <div className="mt-5 grid gap-3">
                  {QUESTIONS[step].answers.map((a) => (
                    <button
                      key={a.label}
                      onClick={() => pick(a)}
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left hover:bg-white/10"
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div>
                <div className="text-xs text-white/60">Recommandation</div>
                <div className="mt-2 text-2xl font-semibold text-amber-300/90">{winnerData.title}</div>
                <div className="mt-2 text-white/75">{winnerData.tagline}</div>

                <div className="mt-5 rounded-2xl border border-amber-400/15 bg-amber-500/10 p-4">
                  <div className="text-sm font-semibold">À partir de {winnerData.priceFromEUR.toLocaleString("fr-FR")}€</div>
                  <div className="text-xs text-white/65 mt-1">
                    Durées : {winnerData.durationOptions.join(" • ")}
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <a
                    href="#destinations"
                    className="rounded-2xl border border-amber-400/20 bg-amber-500/25 px-4 py-3 text-sm hover:bg-amber-500/35"
                  >
                    Voir les destinations
                  </a>
                  <button
                    onClick={reset}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm hover:bg-white/10"
                  >
                    Refaire le quiz
                  </button>
                </div>
              </div>
            )}
          </GlassCard>
        </div>
      </Container>
    </section>
  );
}
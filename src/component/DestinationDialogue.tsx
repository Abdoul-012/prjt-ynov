import { Modal } from "./Modal";
import type { Destination } from "../data/destination";

export function DestinationDialog({
  destination,
  open,
  onClose,
}: {
  destination: Destination | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!destination) return null;

  return (
    <Modal open={open} onClose={onClose} title={destination.title}>
      <div className="grid gap-4">
        <div className="rounded-2xl overflow-hidden border border-white/10">
          <img src={destination.image} alt={destination.title} className="h-48 w-full object-cover" loading="lazy" />
        </div>

        <div>
          <div className="text-xs text-white/60">{destination.eraLabel}</div>
          <div className="mt-2 text-sm text-white/80 leading-relaxed">{destination.tagline}</div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-sm font-semibold">Points forts</div>
            <ul className="mt-2 space-y-1 text-sm text-white/75">
              {destination.highlights.map((h) => (
                <li key={h}>• {h}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-sm font-semibold">Sécurité</div>
            <ul className="mt-2 space-y-1 text-sm text-white/75">
              {destination.safety.map((s) => (
                <li key={s}>• {s}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-400/15 bg-amber-500/10 p-4">
          <div className="text-sm font-semibold">À partir de {destination.priceFromEUR.toLocaleString("fr-FR")}€</div>
          <div className="text-xs text-white/65 mt-1">
            Durées : {destination.durationOptions.join(" • ")} — Profil : {destination.idealFor.join(", ")}
          </div>
        </div>

        <button
          onClick={onClose}
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm hover:bg-white/10"
        >
          Revenir aux destinations
        </button>
      </div>
    </Modal>
  );
}
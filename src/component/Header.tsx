import { Container } from "./Container";



export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl border border-amber-400/20 bg-amber-500/15 grid place-items-center">
              ✦
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-wide">TimeTravel Agency</div>
              <div className="text-xs text-white/60">Luxury Temporal Concierge</div>
            </div>
          </div>

          <nav className="hidden sm:flex items-center gap-4 text-sm text-white/70">
            <a className="hover:text-white" href="#destinations">Destinations</a>
            <a className="hover:text-white" href="#whyus">Garanties</a>
            <a className="hover:text-white" href="#quiz">Quiz</a>
          </nav>

          <a
            href="#destinations"
            className="rounded-2xl border border-amber-400/20 bg-amber-500/20 px-4 py-2 text-sm hover:bg-amber-500/30"
          >
            Explorer
          </a>
        </div>
      </Container>
    </header>
  );
}
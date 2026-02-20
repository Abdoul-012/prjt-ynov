import { Container } from "./Container";


export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/30">
      <Container>
        <div className="py-10 text-sm text-white/60 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} TimeTravel Agency — Projet pédagogique</div>
          <div className="text-xs">Assets à remplacer par vos visuels du Projet 1 (images/vidéo).</div>
        </div>
      </Container>
    </footer>
  );
}
export type DestinationId = "paris-1889" | "cretace-65m" | "florence-1504";

export type Destination = {
  id: DestinationId;
  title: string;
  eraLabel: string;
  tagline: string;
  image: string; // /images/...
  highlights: string[];
  safety: string[];
  idealFor: string[];
  durationOptions: string[];
  priceFromEUR: number;
};

export const DESTINATIONS: Destination[] = [
  {
    id: "paris-1889",
    title: "Paris 1889",
    eraLabel: "Belle Époque — Exposition Universelle",
    tagline: "La ville lumière au sommet de son élégance. Tour Eiffel, fêtes et salons.",
    image: "/images/Gemini_Generated_Image_uzapptuzapptuzap.png",
    highlights: [
      "Accès VIP à l’Exposition Universelle",
      "Soirée privée sur la Tour Eiffel",
      "Bal Belle Époque & dîner gastronomique",
    ],
    safety: [
      "Briefing discret (étiquette, monnaie, zones)",
      "Fenêtre temporelle sécurisée & retour garanti",
      "Chrono-Assurance premium incluse",
    ],
    idealFor: ["culture", "architecture", "raffinement"],
    durationOptions: ["48h", "72h", "5 jours"],
    priceFromEUR: 2900,
  },
  {
    id: "cretace-65m",
    title: "Crétacé -65M",
    eraLabel: "Nature extrême — dinosaures",
    tagline: "Une immersion spectaculaire, encadrée, dans la nature la plus sauvage.",
    image: "/images/Gemini_Generated_Image_tkvm7itkvm7itkvm.png",
    highlights: [
      "Safari chrono-guidé en zones sûres",
      "Dôme de protection & drones d’observation",
      "Campement sécurisé sous un ciel intact",
    ],
    safety: [
      "Aucune interaction directe autorisée",
      "Extraction d’urgence (standard luxe)",
      "Distance réglementaire avec la faune",
    ],
    idealFor: ["aventure", "nature", "adrénaline"],
    durationOptions: ["24h", "48h", "72h"],
    priceFromEUR: 8900,
  },
  {
    id: "florence-1504",
    title: "Florence 1504",
    eraLabel: "Renaissance — art & génie",
    tagline: "L’âge d’or artistique : ateliers, architecture, humanisme et beauté.",
    image: "/images/Gemini_Generated_Image_2pyr6x2pyr6x2pyr.png",
    highlights: [
      "Parcours privé Renaissance avec historien",
      "Atelier d’esquisse inspiré des maîtres",
      "Visites confidentielles des chantiers",
    ],
    safety: [
      "Identité de couverture fournie",
      "Mini-formation codes sociaux & langage",
      "Logement discret, retour sécurisé",
    ],
    idealFor: ["art", "histoire", "musées"],
    durationOptions: ["48h", "72h", "5 jours"],
    priceFromEUR: 3200,
  },
];
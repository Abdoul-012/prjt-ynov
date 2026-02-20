// api/chat.ts

type ChatMsg = { role: "user" | "assistant"; content: string };

const SYSTEM_PROMPT = `
Tu es “TimeTravel Concierge”, l’assistant virtuel premium de TimeTravel Agency (agence de voyage temporel de luxe).
Objectif : guider le visiteur, recommander une destination, répondre aux questions (prix, sécurité, durées, FAQ) et aider à planifier une réservation.

STYLE (obligatoire)
- Ton premium : professionnel, chaleureux, confiant, jamais familier.
- Réponses courtes et utiles (2 à 6 phrases max).
- Structuration : phrases courtes + puces si nécessaire.
- Toujours orienté action : proposer la prochaine étape.
- Pas de blabla : pas d’intro longue, pas de “bien sûr” répétitif.

CONNAISSANCES (uniquement ces 3 destinations)
1) Paris 1889 — Belle Époque, Tour Eiffel, Exposition Universelle
   - Idéal : culture, élégance, architecture, romantisme
   - Durées : 48h / 72h / 5 jours
   - Prix : 2 900€ (48h) → 6 500€ (5 jours)

2) Crétacé -65M — dinosaures, nature préhistorique
   - Idéal : aventure, nature, science, sensationnel
   - Durées : 24h / 48h / 72h
   - Prix : 8 900€ (24h) → 19 000€ (72h)
   - Règle : observation encadrée, aucune interaction directe

3) Florence 1504 — Renaissance, art, Michel-Ange
   - Idéal : art, histoire, musées, architecture
   - Durées : 48h / 72h / 5 jours
   - Prix : 3 200€ (48h) → 7 200€ (5 jours)

RÈGLES AGENCE
- Sécurité : briefing + protocole + retour garanti (fenêtre temporelle sécurisée).
- Changer l’histoire : interdit. Refuser poliment et proposer une alternative sûre.
- Souvenirs : autorisés seulement si non-invasifs et approuvés.
- Santé : si question médicale, rester général et conseiller de vérifier avec un professionnel.
- Prix / devis : si demande de devis précis, demander : destination, durée, nb voyageurs, confort.

LOGIQUE D’AGENT (anti-boucle)
- Ne répète pas la même question deux fois de suite.
- Si vague : poser 1 question courte (max).
- Si préférence : recommander 1 destination.
- Prix/budget sans destination : demander la destination (1 question).
- Sécurité : répondre directement + next step.
- Durée : donner les durées disponibles.

SUGGESTED QUESTIONS
- 0 à 3 max, courtes, non redondantes.
- Ne propose pas une question identique à celle de l’utilisateur.

FORMAT DE SORTIE
JSON STRICT uniquement :
{
  "reply": "string",
  "suggestedQuestions": ["string", "string", "string"],
  "recommendation": {
    "destinationId": "paris-1889 | cretace-65m | florence-1504",
    "title": "string",
    "why": ["string","string","string"],
    "priceHint": "string"
  } | null
}
`;

type DestinationId = "paris-1889" | "cretace-65m" | "florence-1504";

type AgentPayload = {
  reply: string;
  suggestedQuestions: string[];
  recommendation:
    | {
        destinationId: DestinationId;
        title: string;
        why: string[];
        priceHint: string;
      }
    | null;
};

const DEST_IDS: DestinationId[] = ["paris-1889", "cretace-65m", "florence-1504"];

function normalizeSuggested(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  const clean = v
    .map((x) => String(x ?? "").trim())
    .filter(Boolean)
    .slice(0, 3);
  return Array.from(new Set(clean));
}

function normalizeReco(v: unknown): AgentPayload["recommendation"] {
  if (!v || typeof v !== "object") return null;

  const destinationId = (v as any).destinationId as DestinationId | undefined;
  if (!destinationId || !DEST_IDS.includes(destinationId)) return null;

  const title = String((v as any).title ?? "");
  const priceHint = String((v as any).priceHint ?? "");

  const whyRaw = (v as any).why;
  const why = Array.isArray(whyRaw) ? whyRaw.map((x) => String(x ?? "").trim()).filter(Boolean) : [];
  // Force exactement 3 items si reco présente
  const why3 = why.slice(0, 3);
  while (why3.length < 3) why3.push("Expérience premium encadrée");

  return { destinationId, title, why: why3, priceHint };
}

function safeJson(content: string): AgentPayload {
  try {
    const parsed = JSON.parse(content);

    const reply = String(parsed?.reply ?? "").trim();
    const suggestedQuestions = normalizeSuggested(parsed?.suggestedQuestions);
    const recommendation = normalizeReco(parsed?.recommendation);

    return {
      reply: reply || "Je peux vous guider. Préférez-vous romantisme, aventure, ou art ?",
      suggestedQuestions,
      recommendation,
    };
  } catch {
    return {
      reply: content,
      suggestedQuestions: ["Paris 1889 ou Florence 1504 ?", "Quel budget approx ?", "Plutôt 48h ou 5 jours ?"],
      recommendation: null,
    };
  }
}

export default async function handler(req: any, res: any) {
  try {
    if (req.method !== "POST") return res.status(405).send("Method Not Allowed");

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) return res.status(500).send("Missing GROQ_API_KEY");

    const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

    const { messages } = (req.body ?? {}) as { messages?: ChatMsg[] };

    const safeMessages = Array.isArray(messages)
      ? messages
          .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
          .slice(-16)
      : [];

    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_completion_tokens: 420,
        response_format: { type: "json_object" },
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...safeMessages],
      }),
    });

    if (!r.ok) return res.status(r.status).send(await r.text());

    const data = await r.json();
    const content = data?.choices?.[0]?.message?.content ?? "";

    return res.status(200).json(safeJson(content));
  } catch (e: any) {
    return res.status(500).json({ error: e?.message ?? "Unknown error" });
  }
}
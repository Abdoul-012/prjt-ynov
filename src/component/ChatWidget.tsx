import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type ChatMsg = { role: "user" | "assistant"; content: string };

type AgentResponse = {
  reply: string;
  suggestedQuestions?: string[];
  recommendation?: {
    destinationId: "paris-1889" | "cretace-65m" | "florence-1504";
    title: string;
    why: string[];
    priceHint: string;
  } | null;
};

async function sendToAgent(messages: ChatMsg[]): Promise<AgentResponse> {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });
  if (!res.ok) throw new Error(await res.text());
  return (await res.json()) as AgentResponse;
}

function TypingIndicator() {
  return (
    <div className="text-xs text-white/60 flex items-center gap-2">
      <span>Le concierge réfléchit</span>
      <span className="inline-flex gap-1">
        <span className="w-1 h-1 rounded-full bg-white/50 animate-bounce [animation-delay:-0.2s]" />
        <span className="w-1 h-1 rounded-full bg-white/50 animate-bounce [animation-delay:-0.1s]" />
        <span className="w-1 h-1 rounded-full bg-white/50 animate-bounce" />
      </span>
    </div>
  );
}

function MarkdownBubble({ role, content }: { role: "user" | "assistant"; content: string }) {
  const base = "max-w-[86%] rounded-2xl px-3 py-2 text-sm leading-relaxed border";
  const cls =
    role === "user"
      ? `${base} bg-amber-500/20 border-amber-400/20 text-white`
      : `${base} bg-white/10 border-white/10 text-white`;

  return (
    <div className={role === "user" ? "flex justify-end" : "flex justify-start"}>
      <div className={cls}>
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            p: ({ children }) => <p className="m-0 whitespace-pre-wrap">{children}</p>,
            strong: ({ children }) => <strong className="text-white font-semibold">{children}</strong>,
            em: ({ children }) => <em className="text-white/90">{children}</em>,
            ul: ({ children }) => <ul className="my-2 ml-4 list-disc text-white/85">{children}</ul>,
            ol: ({ children }) => <ol className="my-2 ml-4 list-decimal text-white/85">{children}</ol>,
            li: ({ children }) => <li className="my-1">{children}</li>,
            a: ({ children, href }) => (
              <a href={href} className="text-amber-200/90 underline underline-offset-2">
                {children}
              </a>
            ),
            code: ({ children }) => (
              <code className="rounded bg-black/30 px-1 py-0.5 text-xs text-white/85">{children}</code>
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}

const INITIAL_MESSAGE: ChatMsg = {
  role: "assistant",
  content:
    "Bienvenue chez **TimeTravel Agency** ✦\n\nDites-moi ce que vous aimez (**art**, **aventure**, **architecture**, **romantisme**) et je vous recommande l’époque idéale.",
};

const INITIAL_SUGGESTED = [
  "Je veux une expérience romantique",
  "Je veux une aventure nature",
  "Je veux un séjour artistique",
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<ChatMsg[]>([INITIAL_MESSAGE]);
  const [suggested, setSuggested] = useState<string[]>(INITIAL_SUGGESTED);
  const [reco, setReco] = useState<AgentResponse["recommendation"]>(null);

  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lastSuggestedKey = useRef<string>("");

  const canSend = useMemo(() => input.trim().length > 0 && !loading, [input, loading]);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 80);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const el = listRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, open, reco, suggested, loading]);

  function openDestinationFromChat(destinationId: string) {
    const el = document.getElementById("destinations");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.dispatchEvent(new CustomEvent("open-destination", { detail: destinationId }));
  }

  function resetChat() {
    setMessages([INITIAL_MESSAGE]);
    setSuggested(INITIAL_SUGGESTED);
    setReco(null);
    setInput("");
    lastSuggestedKey.current = "";
  }

  function normalizeSuggested(arr: unknown): string[] {
    if (!Array.isArray(arr)) return [];
    const clean = arr
      .map((s) => String(s ?? "").trim())
      .filter(Boolean)
      .slice(0, 3);

    // dédoublonnage simple
    return Array.from(new Set(clean));
  }

  async function ask(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;

    const next: ChatMsg[] = [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setLoading(true);
    setReco(null);

    try {
      const data = await sendToAgent(next);

      const assistantMsg: ChatMsg = { role: "assistant", content: data.reply ?? "" };
      setMessages([...next, assistantMsg]);

      const sq = normalizeSuggested(data.suggestedQuestions);
      const key = sq.join("|");

      // ✅ Anti-boucle : n’écrase pas les suggestions si vides/identiques
      if (sq.length > 0 && key !== lastSuggestedKey.current) {
        setSuggested(sq);
        lastSuggestedKey.current = key;
      }

      setReco(data.recommendation ?? null);
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: "Je rencontre un souci technique. Réessayez dans un instant.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function send() {
    if (!canSend) return;
    const text = input.trim();
    setInput("");
    await ask(text);
  }

  const quickActions = [
    { label: "Prix", prompt: "Donne-moi les prix par destination et les durées disponibles." },
    { label: "Sécurité", prompt: "Explique le protocole de sécurité et les règles de discrétion." },
    { label: "FAQ", prompt: "Réponds aux questions fréquentes (souvenirs, changer l’histoire, santé)." },
    { label: "Réserver", prompt: "Je veux réserver : aide-moi à planifier (destination, durée, voyageurs, dates)." },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="w-[330px] sm:w-[390px] h-[590px] rounded-3xl overflow-hidden border border-white/10 bg-zinc-950/95 backdrop-blur-xl shadow-2xl">
          {/* Header */}
          <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold tracking-wide">TimeTravel Concierge</div>
              <div className="text-xs text-white/60">Conseils • FAQ • Prix • Sécurité</div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={resetChat}
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs hover:bg-white/10 text-white/80"
                title="Réinitialiser"
              >
                Reset
              </button>
              <button
                onClick={() => setOpen(false)}
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs hover:bg-white/10"
              >
                Fermer
              </button>
            </div>
          </div>

          {/* Quick actions */}
          <div className="px-4 py-3 border-b border-white/10 flex flex-wrap gap-2">
            {quickActions.map((a) => (
              <button
                key={a.label}
                onClick={() => ask(a.prompt)}
                disabled={loading}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/75 hover:bg-white/10 disabled:opacity-50"
              >
                {a.label}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div ref={listRef} className="p-4 space-y-3 h-[380px] overflow-auto">
            {messages.map((m, i) => (
              <MarkdownBubble key={`${i}-${m.role}`} role={m.role} content={m.content} />
            ))}

            {loading && <TypingIndicator />}

            {/* Recommendation card */}
            {reco && (
              <div className="rounded-2xl border border-amber-400/15 bg-amber-500/10 p-4">
                <div className="text-xs text-white/60">Recommandation</div>
                <div className="mt-1 text-sm font-semibold text-amber-300/90">{reco.title}</div>
                <ul className="mt-2 space-y-1 text-sm text-white/75">
                  {reco.why.slice(0, 3).map((w) => (
                    <li key={w}>• {w}</li>
                  ))}
                </ul>
                <div className="mt-3 text-xs text-white/65">{reco.priceHint}</div>
                <button
                  onClick={() => openDestinationFromChat(reco.destinationId)}
                  className="mt-3 w-full rounded-2xl border border-amber-400/20 bg-amber-500/25 px-4 py-2.5 text-sm hover:bg-amber-500/35"
                >
                  Explorer cette destination
                </button>
              </div>
            )}

            {/* Suggestions */}
            {suggested.length > 0 && !loading && (
              <div className="pt-2">
                <div className="text-xs text-white/60 mb-2">Suggestions</div>
                <div className="flex flex-wrap gap-2">
                  {suggested.map((s) => (
                    <button
                      key={s}
                      onClick={() => ask(s)}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/75 hover:bg-white/10"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-white/10 flex gap-2">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder="Posez-moi vos questions sur les voyages temporels..."
              className="flex-1 rounded-2xl bg-white/10 border border-white/10 px-3 py-2 text-sm outline-none focus:border-amber-400/40"
            />
            <button
              onClick={send}
              disabled={!canSend}
              className="rounded-2xl px-3 py-2 text-sm border border-amber-400/20 bg-amber-500/25 hover:bg-amber-500/35 disabled:opacity-50"
            >
              Envoyer
            </button>
          </div>
        </div>
      )}

      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="h-12 w-12 rounded-full border border-white/10 bg-amber-500/25 hover:bg-amber-500/35 shadow-xl"
          aria-label="Ouvrir le chat"
        >
          💬
        </button>
      )}
    </div>
  );
}
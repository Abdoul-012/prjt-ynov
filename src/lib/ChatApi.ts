export type ChatMsg = { role: "user" | "assistant"; content: string };

export async function sendToAgent(messages: ChatMsg[]) {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });

  if (!res.ok) throw new Error(await res.text());
  return (await res.json()) as { content: string };
}
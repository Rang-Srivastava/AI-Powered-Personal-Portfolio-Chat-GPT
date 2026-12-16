function formatConversation(messages) {
  return [
    "Here is the complete conversation so far. Use it as context and respond to the latest user message.",
    ...messages.map((message) => {
      const speaker = message.role === "assistant" ? "Assistant" : "User";
      return `${speaker}: ${message.content}`;
    }),
  ].join("\n\n");
}

export async function sendMessage(messages) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question: formatConversation(messages) }),
  });

  if (!response.ok) {
    let detail = `The assistant request failed (${response.status}).`;
    try {
      const body = await response.json();
      if (typeof body.detail === "string") {
        detail = body.detail;
      }
    } catch {
      // Keep the HTTP status message when the server does not return JSON.
    }
    throw new Error(detail);
  }

  const body = await response.json();
  if (typeof body.answer !== "string" || !body.answer.trim()) {
    throw new Error("The assistant returned an empty or invalid response.");
  }

  return body.answer;
}

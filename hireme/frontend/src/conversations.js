const STORAGE_KEY = "hireme-ai-conversations";
const MAX_CONVERSATIONS = 2;

function createId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function createConversation() {
  return {
    id: createId(),
    title: "New chat",
    messages: [],
    updatedAt: new Date().toISOString(),
  };
}

export function loadConversations() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(stored)) {
      return [];
    }

    return stored
      .filter(
        (conversation) =>
          conversation &&
          typeof conversation.id === "string" &&
          Array.isArray(conversation.messages),
      )
      .slice(0, MAX_CONVERSATIONS);
  } catch {
    return [];
  }
}

export function saveConversations(conversations) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(conversations.slice(0, MAX_CONVERSATIONS)),
    );
    return true;
  } catch {
    return false;
  }
}

export function upsertConversation(conversations, updatedConversation) {
  return [
    updatedConversation,
    ...conversations.filter(
      (conversation) => conversation.id !== updatedConversation.id,
    ),
  ].slice(0, MAX_CONVERSATIONS);
}

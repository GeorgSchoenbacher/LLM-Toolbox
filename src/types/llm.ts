export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type LlmSettings = {
  baseUrl: string;
  apiKey: string;
  model: string;
};

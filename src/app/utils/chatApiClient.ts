"use server";

import { getAxiosInstance } from "./getAxiosInstance-server";
import { createErrorResponse } from "./errorResponse";
import { ErrorResponse } from "@/types/error";
import { ChatMessage, LlmSettings } from "@/types/llm";

export async function sendChat(
  settings: LlmSettings,
  messages: ChatMessage[]
): Promise<string | ErrorResponse> {
  try {
    const axiosInstance = await getAxiosInstance(settings);
    const response = await axiosInstance.post("/chat/completions", {
      model: settings.model,
      messages,
      temperature: 0.2,
      stream: false,
    });

    const content: string = response.data?.choices?.[0]?.message?.content ?? "";
    return content.trim();
  } catch (e) {
    return createErrorResponse(e);
  }
}

"use client";

import { useReducer } from "react";
import { useSettings } from "../context/SettingsContext";
import { sendChat } from "./chatApiClient";
import { isErrorResponse } from "./errorResponse";
import { ChatMessage } from "@/types/llm";
import { ChatAction, ChatState } from "@/types/chat";

function reducer(_state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case "start":
      return { status: "loading" };
    case "success":
      return { status: "done", result: action.result };
    case "failure":
      return { status: "error", error: action.error };
    case "reset":
      return { status: "idle" };
  }
}

export function useChat() {
  const { settings } = useSettings();
  const [state, dispatch] = useReducer(reducer, { status: "idle" });

  async function run(systemPrompt: string, userContent: string) {
    if (!userContent.trim()) {
      dispatch({ type: "failure", error: "Bitte zuerst einen Text eingeben." });
      return;
    }
    dispatch({ type: "start" });

    const messages: ChatMessage[] = [
      { role: "system", content: systemPrompt },
      { role: "user", content: userContent },
    ];

    const result = await sendChat(settings, messages);
    if (isErrorResponse(result)) {
      dispatch({ type: "failure", error: result.message });
    } else {
      dispatch({ type: "success", result });
    }
  }

  function reset() {
    dispatch({ type: "reset" });
  }

  return { state, run, reset };
}

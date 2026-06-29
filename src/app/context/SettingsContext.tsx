"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { LlmSettings } from "@/types/llm";

type SettingsContextType = {
  settings: LlmSettings;
  setSettings: (value: LlmSettings) => void;
  ready: boolean;
};

const STORAGE_KEY = "llm-toolbox-settings";

const defaultSettings: LlmSettings = {
  baseUrl: process.env.NEXT_PUBLIC_LLM_BASE_URL ?? "https://api.openai.com/v1",
  model: process.env.NEXT_PUBLIC_LLM_MODEL ?? "gpt-4o-mini",
  apiKey: process.env.NEXT_PUBLIC_LLM_API_KEY ?? "",
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettingsState] = useState<LlmSettings>(defaultSettings);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setSettingsState({ ...defaultSettings, ...JSON.parse(stored) });
      }
    } catch {
      setSettingsState(defaultSettings);
    }
    setReady(true);
  }, []);

  const setSettings = (value: LlmSettings) => {
    setSettingsState(value);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
      setSettingsState(value);
    }
  };

  return (
    <SettingsContext.Provider value={{ settings, setSettings, ready }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within a SettingsProvider.");
  }
  return context;
}

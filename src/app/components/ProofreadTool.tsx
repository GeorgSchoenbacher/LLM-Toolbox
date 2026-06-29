"use client";

import { useState } from "react";
import { useChat } from "../utils/useChat";
import { proofreadSystemPrompt } from "../utils/prompts";
import { TEXT_LANGUAGES } from "@/config/toolOptions";
import ToolPanel from "./ToolPanel";
import ProofreadResultView from "./ProofreadResultView";
import styles from "./ToolPanel.module.css";

export default function ProofreadTool() {
  const { state, run } = useChat();
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState("Deutsch");

  return (
    <ToolPanel
      inputPlaceholder="Text zur Korrektur eingeben …"
      input={input}
      onInputChange={setInput}
      actionLabel="Prüfen"
      state={state}
      onRun={() => run(proofreadSystemPrompt(language), input)}
      renderResult={(raw) => <ProofreadResultView raw={raw} />}
      options={
        <label className={styles.selectField}>
          <span>Sprache des Textes</span>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            {TEXT_LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </label>
      }
    />
  );
}

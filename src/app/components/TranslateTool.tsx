"use client";

import { useState } from "react";
import { useChat } from "../utils/useChat";
import { translateSystemPrompt } from "../utils/prompts";
import { TARGET_LANGUAGES } from "@/config/toolOptions";
import ToolPanel from "./ToolPanel";
import styles from "./ToolPanel.module.css";

export default function TranslateTool() {
  const { state, run } = useChat();
  const [input, setInput] = useState("");
  const [targetLanguage, setTargetLanguage] = useState("Englisch");

  return (
    <ToolPanel
      inputPlaceholder="Text zum Übersetzen eingeben …"
      input={input}
      onInputChange={setInput}
      actionLabel="Übersetzen"
      state={state}
      onRun={() => run(translateSystemPrompt(targetLanguage), input)}
      options={
        <label className={styles.selectField}>
          <span>Zielsprache</span>
          <select
            value={targetLanguage}
            onChange={(e) => setTargetLanguage(e.target.value)}
          >
            {TARGET_LANGUAGES.map((lang) => (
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

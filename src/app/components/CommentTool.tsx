"use client";

import { useState } from "react";
import { useChat } from "../utils/useChat";
import { commentSystemPrompt } from "../utils/prompts";
import { PROGRAMMING_LANGUAGES, COMMENT_STYLES } from "@/config/toolOptions";
import ToolPanel from "./ToolPanel";
import CodeResultView from "./CodeResultView";
import styles from "./ToolPanel.module.css";

export default function CommentTool() {
  const { state, run } = useChat();
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState("JavaScript");
  const [commentStyle, setCommentStyle] = useState(COMMENT_STYLES["JavaScript"][0]);

  function changeLanguage(value: string) {
    setLanguage(value);
    setCommentStyle(COMMENT_STYLES[value][0]);
  }

  return (
    <ToolPanel
      inputPlaceholder="Quellcode hier einfügen …"
      input={input}
      onInputChange={setInput}
      actionLabel="Kommentieren"
      state={state}
      monospaceInput
      onRun={() => run(commentSystemPrompt(language, commentStyle), input)}
      renderResult={(raw) => <CodeResultView raw={raw} />}
      options={
        <>
          <label className={styles.selectField}>
            <span>Programmiersprache</span>
            <select
              value={language}
              onChange={(e) => changeLanguage(e.target.value)}
            >
              {PROGRAMMING_LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.selectField}>
            <span>Kommentarstil</span>
            <select
              value={commentStyle}
              onChange={(e) => setCommentStyle(e.target.value)}
            >
              {COMMENT_STYLES[language].map((style) => (
                <option key={style} value={style}>
                  {style}
                </option>
              ))}
            </select>
          </label>
        </>
      }
    />
  );
}

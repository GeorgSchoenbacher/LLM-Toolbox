"use client";

import { ReactNode, useState } from "react";
import { ChatState } from "@/types/chat";
import styles from "./ToolPanel.module.css";

type ToolPanelProps = {
  options?: ReactNode;
  inputPlaceholder: string;
  input: string;
  onInputChange: (value: string) => void;
  actionLabel: string;
  onRun: () => void;
  state: ChatState;
  monospaceInput?: boolean;
  renderResult?: (raw: string) => ReactNode;
};

export default function ToolPanel({
  options,
  inputPlaceholder,
  input,
  onInputChange,
  actionLabel,
  onRun,
  state,
  monospaceInput,
  renderResult,
}: ToolPanelProps) {
  const [copied, setCopied] = useState(false);
  const loading = state.status === "loading";
  const result = state.status === "done" ? state.result : "";

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  const customResult = renderResult ? renderResult(result) : null;

  return (
    <div className={styles.panel}>
      {options && <div className={styles.options}>{options}</div>}

      <div className={styles.columns}>
        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <span className={styles.columnTitle}>Eingabe</span>
            <span className={styles.counter}>{input.length} Zeichen</span>
          </div>
          <textarea
            className={`${styles.textarea} ${monospaceInput ? styles.mono : ""}`}
            value={input}
            placeholder={inputPlaceholder}
            spellCheck={false}
            onChange={(e) => onInputChange(e.target.value)}
          />
          <button
            className={styles.runButton}
            onClick={onRun}
            disabled={loading}
          >
            {loading ? "Bitte warten …" : actionLabel}
          </button>
        </div>

        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <span className={styles.columnTitle}>Ergebnis</span>
            {result && !customResult && (
              <button className={styles.copyButton} onClick={copyResult}>
                {copied ? "Kopiert!" : "Kopieren"}
              </button>
            )}
          </div>
          <div className={styles.output}>
            {loading && (
              <div className={styles.loader}>
                <span className={styles.spinner} />
                Wird verarbeitet …
              </div>
            )}

            {state.status === "error" && (
              <div className={styles.error}>{state.error}</div>
            )}

            {state.status === "done" &&
              (customResult ?? <pre className={styles.result}>{result}</pre>)}

            {state.status === "idle" && (
              <div className={styles.placeholder}>
                Das Ergebnis erscheint hier.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

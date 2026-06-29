"use client";

import { ReactNode, useState } from "react";
import { parseJsonResponse } from "../utils/parse";
import { ProofreadIssue, ProofreadResult } from "@/types/results";
import styles from "./ResultView.module.css";

function highlight(context: string, original: string): ReactNode {
  if (!context) return null;
  if (!original) return context;
  const idx = context.indexOf(original);
  if (idx === -1) return context;
  return (
    <>
      {context.slice(0, idx)}
      <mark className={styles.mark}>
        {context.slice(idx, idx + original.length)}
      </mark>
      {context.slice(idx + original.length)}
    </>
  );
}

function badgeClass(type: string): string {
  if (type.startsWith("Rechtschreib")) return styles.badgeRed;
  if (type.startsWith("Grammatik")) return styles.badgeAmber;
  return styles.badgeBlue;
}

export default function ProofreadResultView({ raw }: { raw: string }) {
  const [copied, setCopied] = useState(false);
  const data = parseJsonResponse<ProofreadResult>(raw);

  if (!data || typeof data.correctedText !== "string") {
    return <pre className={styles.fallback}>{raw}</pre>;
  }

  const issues: ProofreadIssue[] = Array.isArray(data.issues) ? data.issues : [];

  async function copyCorrected() {
    try {
      await navigator.clipboard.writeText(data!.correctedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={styles.view}>
      <div className={styles.sectionHead}>
        <span>Gefundene Fehler</span>
        <span className={styles.count}>{issues.length}</span>
      </div>

      {issues.length === 0 ? (
        <div className={styles.ok}>✓ Keine Fehler gefunden.</div>
      ) : (
        <ul className={styles.issueList}>
          {issues.map((issue, i) => (
            <li key={i} className={styles.issue}>
              <div className={styles.issueTop}>
                <span className={`${styles.badge} ${badgeClass(issue.type)}`}>
                  {issue.type}
                </span>
                <span className={styles.change}>
                  <span className={styles.wrong}>{issue.original}</span>
                  <span className={styles.arrow}>→</span>
                  <span className={styles.right}>{issue.suggestion}</span>
                </span>
              </div>
              {issue.context && (
                <p className={styles.context}>
                  {highlight(issue.context, issue.original)}
                </p>
              )}
              {issue.explanation && (
                <p className={styles.explanation}>{issue.explanation}</p>
              )}
            </li>
          ))}
        </ul>
      )}

      <div className={styles.sectionHead}>
        <span>Korrigierter Text</span>
        <button className={styles.copyButton} onClick={copyCorrected}>
          {copied ? "Kopiert!" : "Kopieren"}
        </button>
      </div>
      <pre className={styles.correctedText}>{data.correctedText}</pre>
    </div>
  );
}

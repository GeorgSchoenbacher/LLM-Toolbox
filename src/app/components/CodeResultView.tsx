"use client";

import { useState } from "react";
import { parseJsonResponse } from "../utils/parse";
import { CodeIssue, CommentResult } from "@/types/results";
import styles from "./ResultView.module.css";

function badgeClass(severity: string): string {
  return severity.startsWith("Fehler") ? styles.badgeRed : styles.badgeAmber;
}

export default function CodeResultView({ raw }: { raw: string }) {
  const [copied, setCopied] = useState(false);
  const data = parseJsonResponse<CommentResult>(raw);

  if (!data || typeof data.commentedCode !== "string") {
    return <pre className={styles.fallback}>{raw}</pre>;
  }

  const issues: CodeIssue[] = Array.isArray(data.syntaxIssues)
    ? data.syntaxIssues
    : [];

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(data!.commentedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={styles.view}>
      <div className={styles.sectionHead}>
        <span>Syntaxprüfung</span>
        <span className={styles.count}>{issues.length}</span>
      </div>

      {issues.length === 0 ? (
        <div className={styles.ok}>✓ Keine Syntaxfehler gefunden.</div>
      ) : (
        <ul className={styles.issueList}>
          {issues.map((issue, i) => (
            <li key={i} className={styles.issue}>
              <div className={styles.issueTop}>
                <span className={`${styles.badge} ${badgeClass(issue.severity)}`}>
                  {issue.severity}
                </span>
                {issue.line != null && (
                  <span className={styles.line}>Zeile {issue.line}</span>
                )}
              </div>
              <p className={styles.explanation}>{issue.description}</p>
            </li>
          ))}
        </ul>
      )}

      <div className={styles.sectionHead}>
        <span>Kommentierter Code</span>
        <button className={styles.copyButton} onClick={copyCode}>
          {copied ? "Kopiert!" : "Kopieren"}
        </button>
      </div>
      <pre className={`${styles.correctedText} ${styles.code}`}>
        {data.commentedCode}
      </pre>
    </div>
  );
}

export type IssueType = "Rechtschreibung" | "Grammatik" | "Zeichensetzung";

export type ProofreadIssue = {
  type: IssueType | string;
  original: string;
  suggestion: string;
  context: string;
  explanation: string;
};

export type ProofreadResult = {
  correctedText: string;
  issues: ProofreadIssue[];
};

export type CodeIssue = {
  line: number | null;
  severity: "Fehler" | "Warnung" | string;
  description: string;
};

export type CommentResult = {
  commentedCode: string;
  syntaxIssues: CodeIssue[];
};

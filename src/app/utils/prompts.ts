import translateMd from "@/prompts/translate.md";
import proofreadMd from "@/prompts/proofread.md";
import commentMd from "@/prompts/comment.md";

function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? "");
}

export function translateSystemPrompt(targetLanguage: string): string {
  return fill(translateMd, { targetLanguage });
}

export function proofreadSystemPrompt(language: string): string {
  return fill(proofreadMd, { language });
}

export function commentSystemPrompt(
  programmingLanguage: string,
  commentStyle: string
): string {
  return fill(commentMd, { programmingLanguage, commentStyle });
}

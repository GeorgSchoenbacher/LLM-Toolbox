export const TARGET_LANGUAGES = [
  "Deutsch",
  "Englisch",
  "Französisch",
  "Spanisch",
  "Italienisch",
  "Türkisch",
  "Kroatisch",
];

export const TEXT_LANGUAGES = ["Deutsch", "Englisch", "Französisch", "Spanisch"];

export const PROGRAMMING_LANGUAGES = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "C#",
  "C++",
];

export const COMMENT_STYLES: Record<string, string[]> = {
  JavaScript: ["JSDoc", "Zeilenkommentare"],
  TypeScript: ["JSDoc / TSDoc", "Zeilenkommentare"],
  Python: ["Docstrings (PEP 257)", "Zeilenkommentare"],
  Java: ["Javadoc", "Zeilenkommentare"],
  "C#": ["XML-Doc-Kommentare", "Zeilenkommentare"],
  "C++": ["Doxygen", "Zeilenkommentare"],
};

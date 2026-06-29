# LLM Toolbox

Single Page Application (Next.js / React / TypeScript) als Frontend für einen
OpenAI-kompatiblen LLM-Endpunkt. Pro Aktion wird genau eine Anfrage gesendet
(Single Shot): das gesamte Dokument geht zusammen mit einem passenden
System-Prompt an den Endpunkt.

## Anwendungsfälle

- Übersetzen – übersetzt das gesamte Dokument in die gewählte Zielsprache (ähnlich DeepL).
- Rechtschreibung & Grammatik – korrigiert den Text und zeigt, wo die Fehler stehen.
- Code kommentieren – ergänzt Quellcode um Kommentare (z. B. JSDoc) und prüft auf Syntaxfehler.

## Endpunkt einrichten

Es wird ein OpenAI-kompatibler Endpunkt benötigt:

1. OpenAI / ChatGPT
   - Base-URL: `https://api.openai.com/v1`
   - Modell: z. B. `gpt-4o-mini`
   - API-Key: `sk-...`
2. Lokal (LM Studio / llama.cpp / Ollama)
   - Base-URL: z. B. `http://localhost:1234/v1`
   - API-Key: meist leer

Endpunkt, Modell und Key lassen sich zur Laufzeit über den Button "Einstellungen"
ändern; sie werden im localStorage des Browsers gespeichert.

## Starten

```
npm install
npm run dev
```

Danach `http://localhost:3000` öffnen.

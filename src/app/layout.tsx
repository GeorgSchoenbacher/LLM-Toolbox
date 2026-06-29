import "./globals.css";
import { ReactNode } from "react";
import { SettingsProvider } from "./context/SettingsContext";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <head>
        <title>LLM Toolbox</title>
      </head>
      <body>
        <SettingsProvider>{children}</SettingsProvider>
      </body>
    </html>
  );
}

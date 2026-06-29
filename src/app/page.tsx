"use client";

import { useRef, useState } from "react";
import { useSettings } from "./context/SettingsContext";
import ModalDialog from "./components/ModalDialog";
import SettingsForm, { SettingsFormRef } from "./components/SettingsForm";
import TranslateTool from "./components/TranslateTool";
import ProofreadTool from "./components/ProofreadTool";
import CommentTool from "./components/CommentTool";

type Tab = "translate" | "proofread" | "comment";

const TABS: { id: Tab; label: string; icon: string; description: string }[] = [
  {
    id: "translate",
    label: "Übersetzen",
    icon: "🌐",
    description: "Übersetzt das gesamte Dokument in die gewählte Zielsprache.",
  },
  {
    id: "proofread",
    label: "Rechtschreibung",
    icon: "✍️",
    description:
      "Findet Rechtschreib-, Grammatik- und Zeichensetzungsfehler und zeigt, wo sie stehen.",
  },
  {
    id: "comment",
    label: "Code kommentieren",
    icon: "💻",
    description:
      "Ergänzt den Code um Kommentare und prüft ihn zusätzlich auf Syntaxfehler.",
  },
];

export default function Home() {
  const { settings } = useSettings();
  const [activeTab, setActiveTab] = useState<Tab>("translate");
  const [showSettings, setShowSettings] = useState(false);
  const settingsFormRef = useRef<SettingsFormRef>(null);

  const active = TABS.find((t) => t.id === activeTab)!;
  const hasKey = settings.apiKey.trim().length > 0;

  return (
    <div className="container">
      <header className="appHeader">
        <div className="brand">
          <div className="logo">AI</div>
          <div>
            <h1>LLM Toolbox</h1>
            <p className="subtitle">
              Übersetzen · Korrigieren · Code kommentieren
            </p>
          </div>
        </div>
        <button
          className="settingsButton"
          onClick={() => setShowSettings(true)}
        >
          <span className={`dot ${hasKey ? "dotOk" : "dotWarn"}`} />
          {settings.model || "Einstellungen"}
        </button>
      </header>

      {!hasKey && (
        <div className="notice">
          Kein API-Key gesetzt. Öffne <strong>Einstellungen</strong> und trage
          Endpunkt, Modell und Key ein.
        </div>
      )}

      <nav className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? "tabActive" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tabIcon">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>

      <p className="toolDescription">{active.description}</p>

      <main className="card">
        {activeTab === "translate" && <TranslateTool />}
        {activeTab === "proofread" && <ProofreadTool />}
        {activeTab === "comment" && <CommentTool />}
      </main>

      {showSettings && (
        <ModalDialog
          title="Endpunkt-Einstellungen"
          onOk={() => settingsFormRef.current?.startSubmit()}
          onCancel={() => setShowSettings(false)}
        >
          <SettingsForm
            ref={settingsFormRef}
            onSubmitted={() => setShowSettings(false)}
          />
        </ModalDialog>
      )}
    </div>
  );
}

"use client";

import { FormEvent, useImperativeHandle, useRef } from "react";
import { useSettings } from "../context/SettingsContext";
import { LlmSettings } from "@/types/llm";
import styles from "./SettingsForm.module.css";

export type SettingsFormRef = {
  startSubmit: () => void;
};

type SettingsFormProps = {
  onSubmitted: () => void;
  ref?: React.Ref<SettingsFormRef>;
};

export default function SettingsForm({ onSubmitted, ref }: SettingsFormProps) {
  const { settings, setSettings } = useSettings();
  const formRef = useRef<HTMLFormElement>(null);

  useImperativeHandle(ref, () => ({
    startSubmit: () => {
      formRef.current?.requestSubmit();
    },
  }));

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);
    const next: LlmSettings = {
      baseUrl: String(formData.get("baseUrl") ?? "").trim(),
      model: String(formData.get("model") ?? "").trim(),
      apiKey: String(formData.get("apiKey") ?? "").trim(),
    };
    setSettings(next);
    onSubmitted();
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
      <label className={styles.field}>
        <span>Endpunkt (Base-URL)</span>
        <input
          type="text"
          name="baseUrl"
          defaultValue={settings.baseUrl}
          placeholder="https://.../v1"
          required
        />
      </label>

      <label className={styles.field}>
        <span>Modell</span>
        <input
          type="text"
          name="model"
          defaultValue={settings.model}
          placeholder="z. B. gpt-4o-mini"
          required
        />
      </label>

      <label className={styles.field}>
        <span>API-Key</span>
        <input
          type="password"
          name="apiKey"
          defaultValue={settings.apiKey}
          placeholder="sk-..."
          autoComplete="off"
        />
      </label>

      <p className={styles.hint}>
        Pro Aktion wird genau eine Anfrage an den Endpunkt gesendet.
      </p>
    </form>
  );
}

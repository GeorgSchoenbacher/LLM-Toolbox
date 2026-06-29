"use server";

import https from "https";
import axios from "axios";
import { LlmSettings } from "@/types/llm";

const agent = new https.Agent({
  rejectUnauthorized: false,
});

export async function getAxiosInstance(settings: LlmSettings) {
  const baseURL = settings.baseUrl.replace(/\/+$/, "");
  return axios.create({
    baseURL,
    timeout: 60000,
    headers: {
      "Content-Type": "application/json",
      ...(settings.apiKey ? { Authorization: `Bearer ${settings.apiKey}` } : {}),
    },
    httpsAgent: agent,
  });
}

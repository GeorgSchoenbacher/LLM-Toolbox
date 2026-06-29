import axios from "axios";
import { ErrorResponse } from "@/types/error";

export function createEmptyErrorResponse(): ErrorResponse {
  return { message: "", validations: {} };
}

export function createErrorResponse(e: unknown): ErrorResponse {
  if (axios.isAxiosError(e)) {
    const data = e.response?.data as any;
    const message =
      data?.error?.message ??
      data?.error ??
      e.response?.statusText ??
      e.message;
    return { message: String(message ?? "Unbekannter Fehler"), validations: {} };
  }
  if (e instanceof Error) {
    return { message: e.message, validations: {} };
  }
  return { message: "Unbekannter Fehler", validations: {} };
}

export function isErrorResponse(value: unknown): value is ErrorResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "message" in value &&
    "validations" in value
  );
}

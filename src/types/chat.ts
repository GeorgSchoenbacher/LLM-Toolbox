export type ChatState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; error: string }
  | { status: "done"; result: string };

export type ChatAction =
  | { type: "start" }
  | { type: "success"; result: string }
  | { type: "failure"; error: string }
  | { type: "reset" };

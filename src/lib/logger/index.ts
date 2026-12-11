// Logger server sederhana. Jangan mencatat password atau token.
type Meta = Record<string, unknown>;

const write = (level: "info" | "warn" | "error", message: string, meta?: Meta) =>
  console[level](JSON.stringify({ time: new Date().toISOString(), level, message, ...meta }));

export const logger = {
  info: (message: string, meta?: Meta) => write("info", message, meta),
  warn: (message: string, meta?: Meta) => write("warn", message, meta),
  error: (message: string, meta?: Meta) => write("error", message, meta),
};

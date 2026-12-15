// Membuat .env dari .env.example dengan SESSION_SECRET acak. Tidak menimpa .env yang sudah ada.
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

if (existsSync(".env")) {
  console.log(".env already exists, skipped.");
} else {
  const secret = randomBytes(32).toString("hex");
  const text = readFileSync(".env.example", "utf8").replace(/^SESSION_SECRET=.*$/m, `SESSION_SECRET=${secret}`);
  writeFileSync(".env", text);
  console.log(".env created with a random SESSION_SECRET.");
}

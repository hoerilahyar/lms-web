import { NextResponse } from "next/server";
import { destroySession } from "@/lib/auth/session";
import { ROUTES } from "@/lib/constants";

// Dipanggil saat API menolak token (kedaluwarsa/dicabut): hapus cookie lalu minta login ulang.
// Cookie tidak bisa dihapus saat render halaman, jadi dilakukan lewat route handler ini.
export async function GET(request: Request) {
  await destroySession();
  return NextResponse.redirect(new URL(ROUTES.login, request.url));
}

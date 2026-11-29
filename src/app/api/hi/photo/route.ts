import { type NextRequest, NextResponse } from "next/server";

import { escapeDiscord, sendDiscord } from "@/lib/discord.server";
import { parseHiName } from "@/lib/hi";

/**
 * The photo match on /hi: the visitor picked a photo. Only the fact is
 * reported — the photo itself never leaves the browser.
 */
export async function POST(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null);
  const { name } = (body ?? {}) as Record<string, unknown>;
  const who = parseHiName(typeof name === "string" ? name : null);

  const sent = await sendDiscord([`📸 ${who ? `**${escapeDiscord(who)}**` : "Jemand"} hat ein Foto ausgewählt`]);

  return sent ? NextResponse.json({ ok: true }) : NextResponse.json({ message: "Not delivered" }, { status: 502 });
}

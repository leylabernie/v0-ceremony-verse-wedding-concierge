import { NextRequest, NextResponse } from "next/server"

export const runtime = "nodejs"

const DEMO_CODES = new Set(["DEMO2026", "CANCUN150", "CEREMONY2026", "DEMO", "SAMPLE"])

function parsePortalCodes(): Set<string> {
  const raw = process.env.CEREMONYVERSE_PORTAL_CODES?.trim()
  if (!raw) return new Set()
  // Support JSON array, JSON object, or comma-separated list
  try {
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) return new Set(parsed.map((s) => String(s).trim().toUpperCase()).filter(Boolean))
    if (typeof parsed === "object" && parsed !== null) {
      return new Set(Object.values(parsed).map((s) => String(s).trim().toUpperCase()).filter(Boolean))
    }
    if (typeof parsed === "string") return new Set(parsed.split(",").map((s) => s.trim().toUpperCase()).filter(Boolean))
  } catch {
    // Fallback: comma / whitespace separated
  }
  return new Set(raw.split(/[,;\s]+/).map((s) => s.trim().toUpperCase()).filter(Boolean))
}

function allowedCodes(): Set<string> {
  const env = parsePortalCodes()
  const combined = new Set<string>()
  for (const c of DEMO_CODES) combined.add(c)
  for (const c of env) combined.add(c)
  return combined
}

export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 })
  }
  const code = typeof (body as { code?: unknown })?.code === "string" ? String((body as { code: string }).code).trim().toUpperCase() : ""
  if (!code) return NextResponse.json({ ok: false, error: "Enter your couple code." }, { status: 400 })
  if (!/^[A-Z0-9_-]{3,32}$/.test(code)) {
    return NextResponse.json({ ok: false, error: "Invalid code format." }, { status: 400 })
  }
  const allowed = allowedCodes()
  if (!allowed.has(code)) {
    return NextResponse.json({ ok: false, error: "Invalid couple code. Try DEMO2026 for preview or contact bhamini@ceremonyverse.com." }, { status: 401 })
  }
  return NextResponse.json({ ok: true, code })
}

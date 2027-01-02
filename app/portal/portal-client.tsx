"use client"

import { useCallback, useMemo, useState, useSyncExternalStore } from "react"
import Link from "next/link"

const PORTAL_STORAGE_EVENT = "cv-portal-checklist-change"

function subscribePortalStorage(callback: () => void) {
  window.addEventListener("storage", callback)
  window.addEventListener(PORTAL_STORAGE_EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(PORTAL_STORAGE_EVENT, callback)
  }
}

type TabId = "roadmap" | "roomblock" | "guests" | "vendors" | "requests"

const tabs: { id: TabId; label: string; shortLabel: string; desc: string; shortDesc: string }[] = [
  { id: "roadmap", label: "Roadmap & To-Dos", shortLabel: "Roadmap", desc: "12→0 mo checklist", shortDesc: "12→0 mo" },
  { id: "roomblock", label: "Room Block & Proposals", shortLabel: "Room Block", desc: "Contracts & comps", shortDesc: "Contracts" },
  { id: "guests", label: "Guests & Transfers", shortLabel: "Guests", desc: "Manifest & flights", shortDesc: "Manifest" },
  { id: "vendors", label: "Vendor Directory", shortLabel: "Vendors", desc: "Curated & vetted", shortDesc: "Curated" },
  { id: "requests", label: "Request Hub", shortLabel: "Requests", desc: "24-hr reply", shortDesc: "24-hr reply" },
]

type ChecklistItem = { id: string; label: string; phase: string; link?: { href: string; label: string } }

const checklistPhases: { phase: string; items: ChecklistItem[] }[] = [
  {
    phase: "Feasibility & Resort Audit · 12–10 mo",
    items: [
      { id: "f1", label: "Compare 2–3 resort proposals line-by-line (same guest count & events)", phase: "Feasibility & Resort Audit" },
      { id: "f2", label: "Request multi-day AV/mandap rate sheets before signing (in-house monopoly check)", phase: "Feasibility & Resort Audit", link: { href: "/blog/indian-destination-wedding-resort-proposal-traps/", label: "See 5 traps guide" } },
      { id: "f3", label: "Confirm outside-vendor fees ($800–$1,500) + 3-night room minimums in writing", phase: "Feasibility & Resort Audit" },
      { id: "f4", label: "Validate Jain / satvik kitchen protocols & outside-caterer rules", phase: "Feasibility & Resort Audit", link: { href: "/blog/indian-wedding-catering-mexico-all-inclusive-resorts/", label: "Catering guide" } },
      { id: "f5", label: "Negotiate price-match, attrition & comp-night thresholds before signing", phase: "Feasibility & Resort Audit" },
    ],
  },
  {
    phase: "Room Block & Vendor Contracts · 9–7 mo",
    items: [
      { id: "r1", label: "Finalize room-block contract, cut-off dates & attrition deadlines", phase: "Room Block & Vendor Contracts" },
      { id: "r2", label: "Secure mandap/decor & DJ/baraat vendors (outside-vendor approvals)", phase: "Room Block & Vendor Contracts" },
      { id: "r3", label: "Book Maharaj / priest & confirm muhurat + Vidhi sequence", phase: "Room Block & Vendor Contracts" },
      { id: "r4", label: "Confirm Mehndi artist & photo/video team (deliverables & travel)", phase: "Room Block & Vendor Contracts" },
      { id: "r5", label: "Review vendor insurance, load-in & sound-curfew rules", phase: "Room Block & Vendor Contracts" },
    ],
  },
  {
    phase: "Outfits & India Sourcing · 6–4 mo",
    items: [
      { id: "o1", label: "Finalize bridal lehenga + groom sherwani measurements (live video)", phase: "Outfits & India Sourcing" },
      { id: "o2", label: "Schedule 2–4 live video shopping sessions with written approvals", phase: "Outfits & India Sourcing", link: { href: "/buy-indian-wedding-outfits-from-india/", label: "India sourcing" } },
      { id: "o3", label: "Confirm shipping, customs & 3-week delivery buffer + local tailor", phase: "Outfits & India Sourcing" },
      { id: "o4", label: "Coordinate family outfits (up to 8) — centralized approvals", phase: "Outfits & India Sourcing" },
      { id: "o5", label: "Plan pressing, garment-bag & travel packing for outfits", phase: "Outfits & India Sourcing" },
    ],
  },
  {
    phase: "Guest Flights & Transfers · 3–1 mo",
    items: [
      { id: "g1", label: "Send guest booking instructions (block vs. outside-block day-pass warning)", phase: "Guest Flights & Transfers" },
      { id: "g2", label: "Track flight manifests & arrival windows for airport transfers", phase: "Guest Flights & Transfers" },
      { id: "g3", label: "Assign transfers, hospitality desk & welcome-bag logistics", phase: "Guest Flights & Transfers" },
      { id: "g4", label: "Finalize dietary notes (Jain / satvik / vegan) + seating", phase: "Guest Flights & Transfers" },
    ],
  },
  {
    phase: "Wedding Week Execution · 0 mo",
    items: [
      { id: "w1", label: "Confirm baraat route, dhol & sound-curfew with resort", phase: "Wedding Week Execution" },
      { id: "w2", label: "Final catering tasting & menu lock (separate prep verification)", phase: "Wedding Week Execution" },
      { id: "w3", label: "Print master timeline + vendor contact sheet for family leads", phase: "Wedding Week Execution" },
      { id: "w4", label: "Rehearse sangeet / Garba flow + AV cue check", phase: "Wedding Week Execution" },
    ],
  },
]

const flatChecklist = checklistPhases.flatMap((p) => p.items)

type GuestRow = {
  name: string
  confirmation: string
  arrival: string
  departure: string
  flight: string
  transfer: "Yes" | "No" | "Pending"
  diet: string
  roomType: string
}

const sampleGuests: GuestRow[] = [
  { name: "Anjali & Rohan Patel (Bride & Groom)", confirmation: "CV-150-G001", arrival: "2027-02-10", departure: "2027-02-15", flight: "AA  2314", transfer: "Yes", diet: "Jain — separate prep", roomType: "Oceanview King" },
  { name: "Sunita & Rajesh Shah (Parents)", confirmation: "CV-150-G002", arrival: "2027-02-09", departure: "2027-02-15", flight: "UA 1187", transfer: "Yes", diet: "Veg / Jain option", roomType: "Suite" },
  { name: "Priya Desai", confirmation: "CV-150-G003", arrival: "2027-02-11", departure: "2027-02-14", flight: "DL  421", transfer: "Yes", diet: "Vegan", roomType: "Deluxe" },
  { name: "Amit & Neha Mehta", confirmation: "CV-150-G004", arrival: "2027-02-11", departure: "2027-02-14", flight: "AA  987", transfer: "No", diet: "Veg", roomType: "Deluxe" },
  { name: "Kavya Iyer", confirmation: "CV-150-G005", arrival: "2027-02-10", departure: "2027-02-13", flight: "AI  127", transfer: "Pending", diet: "Jain", roomType: "Oceanview" },
  { name: "Vikram & Pooja Nair", confirmation: "CV-150-G006", arrival: "2027-02-11", departure: "2027-02-14", flight: "UA  342", transfer: "Yes", diet: "Veg", roomType: "Deluxe Double" },
  { name: "Sanjay Patel", confirmation: "CV-150-G007", arrival: "2027-02-12", departure: "2027-02-14", flight: "6E  52", transfer: "Yes", diet: "Veg", roomType: "Deluxe" },
  { name: "Meera & Arjun Shah", confirmation: "CV-150-G008", arrival: "2027-02-11", departure: "2027-02-15", flight: "DL  884", transfer: "Yes", diet: "Jain + nut allergy", roomType: "Family Suite" },
  { name: "Ravi Deshmukh", confirmation: "CV-150-G009", arrival: "2027-02-10", departure: "2027-02-13", flight: "AA  145", transfer: "Pending", diet: "Veg", roomType: "Deluxe" },
  { name: "Anika & Dhruv Joshi", confirmation: "CV-150-G010", arrival: "2027-02-12", departure: "2027-02-14", flight: "UA  901", transfer: "Yes", diet: "Vegan", roomType: "Oceanview" },
  { name: "Lakshmi & Suresh Kumar", confirmation: "CV-150-G011", arrival: "2027-02-09", departure: "2027-02-14", flight: "AI  191", transfer: "Yes", diet: "Satvik", roomType: "Suite" },
  { name: "Nisha & Karan Singh", confirmation: "CV-150-G012", arrival: "2027-02-11", departure: "2027-02-13", flight: "DL  210", transfer: "No", diet: "Veg", roomType: "Deluxe" },
]

type Vendor = { name: string; category: string; price: string; outsideFee: string; note: string }

const vendors: Vendor[] = [
  { name: "Contracted On-Site Mexico Execution Team", category: "Mexico Planners", price: "$4,000–$8,000+", outsideFee: "Included in CeremonyVerse planning", note: "On-site execution, bilingual coordination, resort liaison" },
  { name: "Mandap & Co. — Riviera Maya", category: "Mandap/Decor", price: "$6,500–$18,000", outsideFee: "$1,200 + 3-night min", note: "Mandap, stage, florals, lighting — in-house AV audit required" },
  { name: "Dhol & Beats México", category: "DJ & Baraat", price: "$1,800–$4,500", outsideFee: "$900 + 3-night", note: "Baraat dhol, DJ, Garba sound — confirm curfew" },
  { name: "Mehndi by Maya — Cancún", category: "Mehndi", price: "$25–$55 per hand", outsideFee: "$800 day-pass", note: "Bridal + family, natural henna, Taj grouping" },
  { name: "Luz & Sombra Photo", category: "Photo/Video", price: "$4,200–$9,500", outsideFee: "$1,500 + 3-night", note: "2 photographers + cinema, 60-day delivery" },
  { name: "Pandit Ashok Sharma", category: "Maharaj", price: "$800–$1,600 + travel", outsideFee: "$0 if contracted via resort", note: "Gujarati Vidhi, muhurat, samagri list" },
  { name: "CeremonyVerse India Sourcing", category: "India Bridal Sourcing", price: "$799 / $2,499 flat fee", outsideFee: "Products + shipping separate, itemized", note: "Live video, measurements, approvals, US customs coordination" },
  { name: "Palace Florals — In-House", category: "Mandap/Decor", price: "Resort in-house $8k–$15k", outsideFee: "No outside fee if in-house", note: "Compare vs outside $6.5k + $1.2k fee — math shown in feasibility audit" },
]

const vendorCategories = ["All", "Mexico Planners", "Mandap/Decor", "DJ & Baraat", "Mehndi", "Photo/Video", "Maharaj", "India Bridal Sourcing"]

export default function PortalClient() {
  const [activeTab, setActiveTab] = useState<TabId>("roadmap")
  const [codeInput, setCodeInput] = useState("")
  const [unlockedCode, setUnlockedCode] = useState<string | null>(null)
  const [authError, setAuthError] = useState<string | null>(null)
  const [isVerifying, setIsVerifying] = useState(false)
  const [guestQuery, setGuestQuery] = useState("")
  const [guestFilter, setGuestFilter] = useState<"All" | "Yes" | "No" | "Pending">("All")
  const [vendorFilter, setVendorFilter] = useState("All")
  const [requestStatus, setRequestStatus] = useState<Record<string, string>>({})

  const isDemo = !unlockedCode
  const workspaceLabel = unlockedCode ? `Workspace — ${unlockedCode}` : "Sample Couple Workspace (Cancún 150-Guest Gujarati Wedding)"
  const storageKey = useMemo(() => `cv_portal_checklist_${unlockedCode || "demo"}`, [unlockedCode])

  const rawChecked = useSyncExternalStore(
    subscribePortalStorage,
    () => {
      try {
        return window.localStorage.getItem(storageKey) ?? "{}"
      } catch {
        return "{}"
      }
    },
    () => "{}",
  )

  const checked = useMemo<Record<string, boolean>>(() => {
    try {
      const parsed = JSON.parse(rawChecked)
      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? (parsed as Record<string, boolean>)
        : {}
    } catch {
      return {}
    }
  }, [rawChecked])

  const setChecked = useCallback(
    (
      updater:
        | Record<string, boolean>
        | ((previous: Record<string, boolean>) => Record<string, boolean>),
    ) => {
      const next = typeof updater === "function" ? updater(checked) : updater
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next))
        window.dispatchEvent(new Event(PORTAL_STORAGE_EVENT))
      } catch {}
    },
    [checked, storageKey],
  )

  const totalTasks = flatChecklist.length
  const completed = flatChecklist.filter((t) => checked[t.id]).length
  const progress = Math.round((completed / totalTasks) * 100)

  const filteredGuests = useMemo(() => {
    return sampleGuests.filter((g) => {
      const matchesQuery =
        !guestQuery ||
        g.name.toLowerCase().includes(guestQuery.toLowerCase()) ||
        g.confirmation.toLowerCase().includes(guestQuery.toLowerCase()) ||
        g.flight.toLowerCase().includes(guestQuery.toLowerCase()) ||
        g.diet.toLowerCase().includes(guestQuery.toLowerCase())
      const matchesFilter = guestFilter === "All" || g.transfer === guestFilter
      return matchesQuery && matchesFilter
    })
  }, [guestQuery, guestFilter])

  const filteredVendors = useMemo(() => {
    if (vendorFilter === "All") return vendors
    return vendors.filter((v) => v.category === vendorFilter)
  }, [vendorFilter])

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthError(null)
    setIsVerifying(true)
    try {
      const res = await fetch("/api/portal-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: codeInput.trim() }),
      })
      const data = await res.json()
      if (data.ok) {
        setUnlockedCode(data.code)
        setCodeInput("")
      } else {
        setAuthError(data.error || "Invalid couple code. Try DEMO2026 for preview.")
      }
    } catch {
      setAuthError("Unable to verify code. Please try again.")
    } finally {
      setIsVerifying(false)
    }
  }

  const handleExportCsv = () => {
    const headers = ["Guest Name", "Confirmation #", "Arrival", "Departure", "Flight #", "Transfer", "Dietary Notes", "Room Type"]
    const rows = filteredGuests.map((g) => [g.name, g.confirmation, g.arrival, g.departure, g.flight, g.transfer, g.diet, g.roomType])
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `ceremonyverse-guest-manifest-${unlockedCode || "demo"}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleExportChecklist = () => {
    const data = { workspace: workspaceLabel, completed: `${completed}/${totalTasks}`, progress: `${progress}%`, checked, exportedAt: new Date().toISOString() }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `ceremonyverse-roadmap-${unlockedCode || "demo"}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleRequestSubmit = async (e: React.FormEvent<HTMLFormElement>, formType: string) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    const payload: Record<string, string> = {}
    formData.forEach((v, k) => (payload[k] = String(v)))
    payload.formType = formType
    payload.workspace = workspaceLabel
    setRequestStatus((s) => ({ ...s, [formType]: "Sending…" }))
    try {
      const res = await fetch("/api/portal-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (data.ok) {
        setRequestStatus((s) => ({ ...s, [formType]: "Sent — we’ll reply within 24 hours. Check your email for confirmation." }))
        form.reset()
      } else {
        setRequestStatus((s) => ({ ...s, [formType]: data.error || "Unable to send. Please email bhamini@ceremonyverse.com or WhatsApp +1 (215) 341-9990." }))
      }
    } catch {
      setRequestStatus((s) => ({ ...s, [formType]: "Network error — please try again or WhatsApp us." }))
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-[#e6dfd5] bg-white">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">CeremonyVerse Client Portal</p>
              <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1f1f1f] sm:text-4xl">Your wedding, in one workspace.</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#4d403a]">
                Transparent planning for Gujarati & Hindu destination weddings — roadmap, room-block math, guest manifest, vetted vendors, and a direct line to Mini. Zero hidden portals.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-flex rounded-full bg-[#f4eee4] px-3 py-1 text-xs font-semibold text-[#7a6841]">Cancún · Riviera Maya · Jamaica · Punta Cana</span>
                <span className="inline-flex rounded-full border border-[#e6dfd5] px-3 py-1 text-xs font-semibold text-[#4d403a]">150-guest Gujarati wedding · Demo data</span>
              </div>
            </div>
            <div className="w-full max-w-sm rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">{isDemo ? "Have a couple code?" : "Unlocked"}</p>
              {isDemo ? (
                <>
                  <p className="mt-1 text-sm leading-6 text-[#4d403a]">Active clients enter your passphrase to save progress. Or explore the demo — no login required.</p>
                  <form onSubmit={handleUnlock} className="mt-3 flex gap-2">
                    <input
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value)}
                      placeholder="Enter code (try DEMO2026)"
                      className="flex-1 rounded-full border border-[#d9cfbf] bg-white px-4 py-2.5 text-sm outline-none placeholder:text-[#9a8a7a] focus:border-[#7a6841]"
                    />
                    <button
                      type="submit"
                      disabled={isVerifying || !codeInput.trim()}
                      className="rounded-full bg-[#7a6841] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                    >
                      {isVerifying ? "…" : "Unlock"}
                    </button>
                  </form>
                  {authError && <p className="mt-2 text-xs text-[#8b3f3f]">{authError}</p>}
                  <p className="mt-2 text-[11px] leading-4 text-[#6a5b52]">Enter the private access code from your welcome email, or explore with demo code <span className="font-mono">DEMO2026</span>.</p>
                </>
              ) : (
                <>
                  <p className="mt-2 font-mono text-sm font-semibold text-[#1f1f1f]">{unlockedCode}</p>
                  <p className="mt-1 text-xs leading-5 text-[#4d403a]">Progress saves to this browser. Export JSON anytime for backup.</p>
                  <button onClick={() => setUnlockedCode(null)} className="mt-3 text-xs font-semibold text-[#7a6841] underline underline-offset-4">
                    Switch to demo
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Demo banner */}
      {isDemo && (
        <div className="bg-[#7a6841] px-6 py-3 text-center text-sm font-medium text-white">
          <span className="font-semibold">Sample Couple Workspace (Cancún 150-Guest Gujarati Wedding)</span> — Preview what you get with any CeremonyVerse package. <span className="opacity-80">Explore every tab — no login required.</span>
        </div>
      )}
      {!isDemo && (
        <div className="bg-[#1f1f1f] px-6 py-3 text-center text-sm font-medium text-[#f4eee4]">
          <span className="font-semibold">{workspaceLabel}</span> — your checklist progress saves automatically in this browser. <span className="text-[#c5a059]">24-hour reply guarantee on all requests.</span>
        </div>
      )}

      {/* Tabs */}
      <div className="sticky top-[65px] z-20 border-b border-[#e6dfd5] bg-[#faf8f5]/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap gap-1.5 py-2 md:grid md:grid-cols-5 md:gap-2">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center justify-center whitespace-nowrap rounded-full px-2.5 md:px-2 lg:px-3 xl:px-4 py-2 xl:py-2.5 text-[11px] md:text-xs xl:text-sm font-semibold transition text-center flex-1 md:flex-none min-w-0 overflow-hidden ${
                  activeTab === t.id ? "bg-[#1f1f1f] text-white" : "bg-white text-[#4d403a] border border-[#e6dfd5] hover:border-[#7a6841] hover:text-[#1f1f1f]"
                }`}
              >
                {/* Mobile: full label + desc (flex-wrap allows wrapping) */}
                <span className="md:hidden">{t.label} · {t.desc}</span>
                {/* Desktop (md+): short label + short desc to fit 5-col grid without clipping */}
                <span className="hidden md:inline truncate">{t.shortLabel} · {t.shortDesc}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-8">
        {/* Roadmap */}
        {activeTab === "roadmap" && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#e6dfd5] bg-white p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#1f1f1f]">Wedding Roadmap & To-Do Tracker</h2>
                  <p className="mt-1 text-sm text-[#4d403a]">12→0-month South Asian destination wedding checklist — checked items save to this browser and export as JSON.</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={handleExportChecklist} className="rounded-full border border-[#7a6841] px-4 py-2 text-xs font-semibold text-[#7a6841]">
                    Export JSON
                  </button>
                  <button
                    onClick={() => setChecked({})}
                    className="rounded-full bg-[#faf8f5] px-4 py-2 text-xs font-semibold text-[#4d403a] border border-[#e6dfd5]"
                  >
                    Reset
                  </button>
                </div>
              </div>
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#4d403a]">
                    {completed} of {totalTasks} completed
                  </span>
                  <span className="text-[#7a6841]">{progress}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#f0ebe3]">
                  <div className="h-full bg-[#7a6841] transition-all" style={{ width: `${progress}%` }} />
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <Link href="/planning-tools/budget-tracker/" className="rounded-full bg-[#1f1f1f] px-4 py-1.5 font-semibold text-white">
                  Open Budget Tracker →
                </Link>
                <Link href="/planning-tools/strategy-matcher/" className="rounded-full border border-[#e6dfd5] bg-white px-4 py-1.5 font-semibold text-[#4d403a]">
                  Resort Strategy Matcher
                </Link>
                <Link href="/planning-tools/ceremony-timeline/" className="rounded-full border border-[#e6dfd5] bg-white px-4 py-1.5 font-semibold text-[#4d403a]">
                  Ceremony Timeline Tool
                </Link>
              </div>
            </div>

            {checklistPhases.map((phase) => {
              const phaseCompleted = phase.items.filter((i) => checked[i.id]).length
              return (
                <div key={phase.phase} className="rounded-2xl border border-[#e6dfd5] bg-white p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-[#1f1f1f]">{phase.phase}</h3>
                    <span className="rounded-full bg-[#faf8f5] px-3 py-1 text-xs font-semibold text-[#7a6841] border border-[#e6dfd5]">
                      {phaseCompleted}/{phase.items.length}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {phase.items.map((item) => (
                      <li key={item.id} className="flex items-start gap-3 rounded-xl border border-[#f0ebe3] bg-[#faf8f5] p-3">
                        <input
                          type="checkbox"
                          checked={!!checked[item.id]}
                          onChange={(e) => setChecked((s) => ({ ...s, [item.id]: e.target.checked }))}
                          className="mt-1 h-4 w-4 rounded border-[#d9cfbf] text-[#7a6841] focus:ring-[#7a6841]"
                        />
                        <div className="flex-1">
                          <p className={`text-sm leading-6 ${checked[item.id] ? "text-[#6a5b52] line-through" : "text-[#1f1f1f]"}`}>{item.label}</p>
                          {item.link && (
                            <Link href={item.link.href} className="text-xs font-semibold text-[#7a6841] underline underline-offset-4">
                              {item.link.label} →
                            </Link>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        )}

        {/* Room Block */}
        {activeTab === "roomblock" && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#e6dfd5] bg-white p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#1f1f1f]">Resort Proposal & Room-Block Tracker</h2>
              <p className="mt-1 text-sm text-[#4d403a]"><span className="font-semibold text-[#7a6841]">Illustrative demo data</span> for 150-guest Cancún wedding — contracted 80 vs. booked 62 nights, $8,520 outside-vendor math, comps, attrition & price-match. Nothing hidden.</p>
              <p className="mt-2 text-xs italic text-[#6a5b52]">All numbers below are illustrative samples — your live contract figures replace them once onboarded.</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-[#1f1f1f] p-5 text-white">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#c5a059]">Contracted</p>
                  <p className="mt-1 font-serif text-3xl">80</p>
                  <p className="text-xs text-white/70">room nights · 3-night min</p>
                </div>
                <div className="rounded-xl bg-[#7a6841] p-5 text-white">
                  <p className="text-xs uppercase tracking-[0.14em] text-white/80">Booked to date</p>
                  <p className="mt-1 font-serif text-3xl">62</p>
                  <p className="text-xs text-white/80">77.5% picked up</p>
                </div>
                <div className="rounded-xl border border-[#e6dfd5] bg-[#faf8f5] p-5">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#7a6841]">Remaining to comp threshold</p>
                  <p className="mt-1 font-serif text-3xl text-[#1f1f1f]">18</p>
                  <p className="text-xs text-[#6a5b52]">Next comp at 75 nights: 1 free room + $800 credit</p>
                </div>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[#e6dfd5] p-5">
                  <h3 className="font-semibold text-[#1f1f1f]">Comp-night thresholds</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#4d403a]">
                    <li className="flex justify-between"><span>1 comp per 30 paid</span><span className="font-mono">30 → 1 free</span></li>
                    <li className="flex justify-between"><span>2nd comp</span><span className="font-mono">60 → 2 free</span></li>
                    <li className="flex justify-between font-semibold"><span>Next milestone</span><span className="font-mono text-[#7a6841]">75 → +$800 credit</span></li>
                    <li className="flex justify-between text-[#6a5b52]"><span>Attrition allowance</span><span>80% (64 nights must be used)</span></li>
                  </ul>
                </div>
                <div className="rounded-xl border border-[#e6dfd5] p-5">
                  <h3 className="font-semibold text-[#1f1f1f]">Payment & attrition deadlines</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#4d403a]">
                    <li className="flex justify-between"><span>Cut-off date</span><span className="font-semibold">Jan 10, 2027</span></li>
                    <li className="flex justify-between"><span>Attrition deadline</span><span>Dec 11, 2026 (60 days)</span></li>
                    <li className="flex justify-between"><span>Final rooming list</span><span>Jan 25, 2027</span></li>
                    <li className="flex justify-between"><span>Balance due</span><span>Jan 27, 2027</span></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e6dfd5] bg-white p-6">
              <h3 className="font-semibold text-[#1f1f1f]">Price-match log</h3>
              <div className="mt-3 overflow-x-auto rounded-xl border border-[#e6dfd5]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-[#f4eee4] text-[#1f1f1f]">
                    <tr>
                      <th className="p-3">Date</th>
                      <th className="p-3">Public rate found</th>
                      <th className="p-3">Block rate</th>
                      <th className="p-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e6dfd5]">
                    <tr>
                      <td className="p-3">Nov 18, 2026</td>
                      <td className="p-3">$289 (Expedia, oceanview)</td>
                      <td className="p-3">$310</td>
                      <td className="p-3"><span className="rounded-full bg-[#365c45] px-2 py-1 text-xs font-semibold text-white">Matched to $289</span></td>
                    </tr>
                    <tr>
                      <td className="p-3">Nov 22, 2026</td>
                      <td className="p-3">$312 (resort.com promo)</td>
                      <td className="p-3">$310</td>
                      <td className="p-3 text-[#6a5b52]">No action — block lower</td>
                    </tr>
                    <tr>
                      <td className="p-3">Dec 02, 2026</td>
                      <td className="p-3">$275 (Priceline)</td>
                      <td className="p-3">$289</td>
                      <td className="p-3"><span className="rounded-full bg-amber-600 px-2 py-1 text-xs font-semibold text-white">Pending resort review</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e6dfd5] bg-white p-6">
              <h3 className="font-semibold text-[#1f1f1f]">Outside-vendor fees — at a glance</h3>
              <p className="mt-1 text-xs text-[#6a5b52]">Real math from your $300 Feasibility audit — before signing, not after.</p>
              <div className="mt-4 overflow-x-auto rounded-xl border border-[#e6dfd5]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-[#1f1f1f] text-white">
                    <tr>
                      <th className="p-3">Vendor</th>
                      <th className="p-3">Outside fee</th>
                      <th className="p-3">Room minimum</th>
                      <th className="p-3">In-house alternative</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e6dfd5]">
                    <tr>
                      <td className="p-3 font-medium">AV & Mandap decor</td>
                      <td className="p-3">$1,200</td>
                      <td className="p-3">3 nights @ $310</td>
                      <td className="p-3">$8,500–$15,000 in-house</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Photography</td>
                      <td className="p-3">$1,500</td>
                      <td className="p-3">3 nights</td>
                      <td className="p-3">Resort preferred $6k–$9k</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Hair/Makeup (2 artists)</td>
                      <td className="p-3">$800 ×2</td>
                      <td className="p-3">3 nights each</td>
                      <td className="p-3">In-house salon $150/pp</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Mehndi artist</td>
                      <td className="p-3">$800</td>
                      <td className="p-3">1–2 nights</td>
                      <td className="p-3">Outside usually approved</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-5 text-[#6a5b52]">Bottom line: 4 outside vendors × ~$1,200 + 3 nights × $310 = <strong>$8,520</strong> before flights — audited in your $300 plan before signing. <Link href="/blog/indian-destination-wedding-resort-proposal-traps/" className="font-semibold text-[#7a6841] underline">See 5 traps guide →</Link></p>
            </div>
          </div>
        )}

        {/* Guests */}
        {activeTab === "guests" && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#e6dfd5] bg-white p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#1f1f1f]">Guest Reservations & Airport Transfer Manifest</h2>
                  <p className="mt-1 text-sm text-[#4d403a]"><span className="font-semibold text-[#7a6841]">Illustrative demo data — 12 sample guests</span> · {filteredGuests.length} shown · Search by name, confirmation, flight, or diet · Filter by transfer</p>
                </div>
                <button onClick={handleExportCsv} className="rounded-full bg-[#1f1f1f] px-5 py-2.5 text-sm font-semibold text-white">
                  Export CSV
                </button>
              </div>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <input
                  value={guestQuery}
                  onChange={(e) => setGuestQuery(e.target.value)}
                  placeholder="Search guests…"
                  className="flex-1 rounded-full border border-[#d9cfbf] bg-[#faf8f5] px-4 py-2.5 text-sm outline-none focus:border-[#7a6841]"
                />
                <div className="flex gap-1">
                  {(["All", "Yes", "No", "Pending"] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setGuestFilter(f)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold border ${guestFilter === f ? "bg-[#7a6841] text-white border-[#7a6841]" : "bg-white text-[#4d403a] border-[#e6dfd5]"}`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#e6dfd5] bg-white">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-[#1f1f1f] text-white">
                    <tr>
                      <th className="p-3">Guest Name</th>
                      <th className="p-3">Confirmation #</th>
                      <th className="p-3">Arrival → Departure</th>
                      <th className="p-3">Flight #</th>
                      <th className="p-3">Transfer</th>
                      <th className="p-3">Dietary</th>
                      <th className="p-3">Room</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e6dfd5]">
                    {filteredGuests.map((g) => (
                      <tr key={g.confirmation} className="hover:bg-[#faf8f5]">
                        <td className="p-3 font-medium text-[#1f1f1f]">{g.name}</td>
                        <td className="p-3 font-mono text-xs">{g.confirmation}</td>
                        <td className="p-3 whitespace-nowrap text-xs">
                          {g.arrival} → {g.departure}
                        </td>
                        <td className="p-3 font-mono text-xs">{g.flight}</td>
                        <td className="p-3">
                          <span className={`rounded-full px-2 py-1 text-xs font-semibold ${g.transfer === "Yes" ? "bg-[#365c45] text-white" : g.transfer === "No" ? "bg-[#8b3f3f] text-white" : "bg-amber-500 text-white"}`}>{g.transfer}</span>
                        </td>
                        <td className="p-3 text-xs">{g.diet}</td>
                        <td className="p-3 text-xs">{g.roomType}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="text-xs text-[#6a5b52]">All 12 rows above are illustrative sample guests — your live manifest replaces them. Transfers marked “Pending” need flight confirmation. Day-pass warning: guests booking outside block may incur resort day-pass fees at check-in.</p>
          </div>
        )}

        {/* Vendors */}
        {activeTab === "vendors" && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#e6dfd5] bg-white p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#1f1f1f]">Curated Destination & India Vendor Directory</h2>
              <p className="mt-1 text-sm text-[#4d403a]"><span className="font-semibold text-[#7a6841]">Illustrative demo data — 8 sample listings</span> · Transparent price ranges + outside-vendor fee notes — filtered by category. Tap “Inquire” to email <span className="font-mono text-xs">bhamini@ceremonyverse.com</span>.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {vendorCategories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setVendorFilter(c)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold border ${vendorFilter === c ? "bg-[#1f1f1f] text-white border-[#1f1f1f]" : "bg-[#faf8f5] text-[#4d403a] border-[#e6dfd5]"}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
                        <p className="text-xs italic text-[#6a5b52]">All 8 listings below are illustrative samples with transparent fee notes — your vetted roster replaces them.</p>
            <div className="grid gap-4 md:grid-cols-2">
              {filteredVendors.map((v) => (
                <div key={v.name} className="rounded-2xl border border-[#e6dfd5] bg-white p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7a6841]">{v.category}</p>
                      <h3 className="mt-1 font-semibold text-[#1f1f1f]">{v.name}</h3>
                    </div>
                    <a href={`mailto:bhamini@ceremonyverse.com?subject=Inquiry: ${encodeURIComponent(v.name)}`} className="rounded-full bg-[#7a6841] px-4 py-1.5 text-xs font-semibold text-white">
                      Inquire
                    </a>
                  </div>
                  <dl className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-[#6a5b52]">Price range</dt>
                      <dd className="font-medium text-[#1f1f1f]">{v.price}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#6a5b52]">Outside-vendor fee</dt>
                      <dd className="font-medium text-[#8b3f3f]">{v.outsideFee}</dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-xs leading-5 text-[#4d403a]">{v.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Requests */}
        {activeTab === "requests" && (
          <div className="space-y-6">
            <div className="rounded-2xl bg-[#1f1f1f] p-6 text-white">
              <h2 className="font-serif text-2xl font-semibold">Direct Request Hub — 24-Hour Reply Guarantee</h2>
              <p className="mt-2 text-sm leading-6 text-white/70">Three structured forms wired to our existing email pipeline. No ticket queue — direct to Mini & team.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {/* Form 1 */}
              <form onSubmit={(e) => handleRequestSubmit(e, "proposal-audit")} className="rounded-2xl border border-[#e6dfd5] bg-white p-6">
                <h3 className="font-semibold text-[#1f1f1f]">Submit a Resort Proposal for Audit</h3>
                <p className="mt-1 text-xs text-[#6a5b52]">We’ll audit hidden AV, mandap & vendor math (Feasibility Plan style).</p>
                <div className="mt-4 space-y-3">
                  <input name="resortName" required placeholder="Resort name" className="w-full rounded-xl border border-[#d9cfbf] bg-[#faf8f5] px-4 py-2.5 text-sm outline-none focus:border-[#7a6841]" />
                  <input name="guestCount" placeholder="Guest count (e.g., 150)" className="w-full rounded-xl border border-[#d9cfbf] bg-[#faf8f5] px-4 py-2.5 text-sm outline-none focus:border-[#7a6841]" />
                  <input name="quoteTotal" placeholder="Quote total (e.g., $68,000)" className="w-full rounded-xl border border-[#d9cfbf] bg-[#faf8f5] px-4 py-2.5 text-sm outline-none focus:border-[#7a6841]" />
                  <textarea name="notes" rows={3} placeholder="Notes, events, catering needs…" className="w-full rounded-xl border border-[#d9cfbf] bg-[#faf8f5] px-4 py-2.5 text-sm outline-none focus:border-[#7a6841]" />
                  <input name="email" required type="email" placeholder="Your email" className="w-full rounded-xl border border-[#d9cfbf] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#7a6841]" />
                </div>
                <button type="submit" className="mt-4 w-full rounded-full bg-[#7a6841] py-2.5 text-sm font-semibold text-white">
                  Submit for Audit
                </button>
                {requestStatus["proposal-audit"] && <p className="mt-2 text-xs leading-5 text-[#4d403a]">{requestStatus["proposal-audit"]}</p>}
              </form>

              {/* Form 2 */}
              <form onSubmit={(e) => handleRequestSubmit(e, "site-inspection")} className="rounded-2xl border border-[#e6dfd5] bg-white p-6">
                <h3 className="font-semibold text-[#1f1f1f]">Request a Site Inspection</h3>
                <p className="mt-1 text-xs text-[#6a5b52]">Mon–Thu preferred, 2+ months notice. We schedule tours, tastings & vendor meets.</p>
                <div className="mt-4 space-y-3">
                  <input name="resortName" required placeholder="Resort to inspect" className="w-full rounded-xl border border-[#d9cfbf] bg-[#faf8f5] px-4 py-2.5 text-sm outline-none focus:border-[#7a6841]" />
                  <input name="dates" required placeholder="Preferred dates (Mon–Thu)" className="w-full rounded-xl border border-[#d9cfbf] bg-[#faf8f5] px-4 py-2.5 text-sm outline-none focus:border-[#7a6841]" />
                  <input name="meetings" placeholder="Tastings / vendor meetings requested" className="w-full rounded-xl border border-[#d9cfbf] bg-[#faf8f5] px-4 py-2.5 text-sm outline-none focus:border-[#7a6841]" />
                  <input name="email" required type="email" placeholder="Your email" className="w-full rounded-xl border border-[#d9cfbf] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#7a6841]" />
                </div>
                <button type="submit" className="mt-4 w-full rounded-full bg-[#1f1f1f] py-2.5 text-sm font-semibold text-white">
                  Request Inspection
                </button>
                {requestStatus["site-inspection"] && <p className="mt-2 text-xs leading-5 text-[#4d403a]">{requestStatus["site-inspection"]}</p>}
              </form>

              {/* Form 3 */}
              <form onSubmit={(e) => handleRequestSubmit(e, "general-question")} className="rounded-2xl border border-[#e6dfd5] bg-white p-6">
                <h3 className="font-semibold text-[#1f1f1f]">Guest Block / Transfer / Planning Question</h3>
                <p className="mt-1 text-xs text-[#6a5b52]">Anything else — block, flights, catering, outfits.</p>
                <div className="mt-4 space-y-3">
                  <input name="subject" required placeholder="Subject" className="w-full rounded-xl border border-[#d9cfbf] bg-[#faf8f5] px-4 py-2.5 text-sm outline-none focus:border-[#7a6841]" />
                  <textarea name="question" required rows={4} placeholder="Your question…" className="w-full rounded-xl border border-[#d9cfbf] bg-[#faf8f5] px-4 py-2.5 text-sm outline-none focus:border-[#7a6841]" />
                  <input name="email" required type="email" placeholder="Your email" className="w-full rounded-xl border border-[#d9cfbf] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#7a6841]" />
                </div>
                <button type="submit" className="mt-4 w-full rounded-full bg-[#7a6841] py-2.5 text-sm font-semibold text-white">
                  Ask Mini
                </button>
                {requestStatus["general-question"] && <p className="mt-2 text-xs leading-5 text-[#4d403a]">{requestStatus["general-question"]}</p>}
              </form>
            </div>
            <p className="text-center text-xs text-[#6a5b52]">
              Or reach us directly: <a href="mailto:bhamini@ceremonyverse.com" className="font-semibold text-[#7a6841] underline">bhamini@ceremonyverse.com</a> · <a href="https://wa.me/12153419990" target="_blank" className="font-semibold text-[#7a6841] underline">WhatsApp +1 (215) 341-9990</a> — 24-hour reply guarantee.
            </p>
          </div>
        )}
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-12">
        <div className="rounded-2xl border border-[#e6dfd5] bg-white p-6 text-center">
          <p className="text-sm text-[#4d403a]">
            Need the full picture? <Link href="/pricing/" className="font-semibold text-[#7a6841] underline">See transparent pricing</Link> ·{" "}
            <Link href="/indian-destination-wedding-planner-mexico/" className="font-semibold text-[#7a6841] underline">Mexico planner guide</Link> ·{" "}
            <Link href="/schedule/" className="font-semibold text-[#7a6841] underline">Book free 30-min call</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

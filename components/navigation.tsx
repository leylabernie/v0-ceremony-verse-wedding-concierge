"use client"

import { cn } from "@/lib/utils"
import { ChevronDown, Menu, X } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

// All internal links use trailing slashes to match next.config.mjs `trailingSlash: true`.
// Without this, Next.js emits a 308 redirect on every click/crawl, wasting crawl
// budget and slowing Google's ability to discover & refresh content.
const destinationSubItems: { label: string; href: string }[] = [
  { label: "All Destinations", href: "/destinations/" },
  { label: "Cancún", href: "/destinations/cancun-indian-wedding/" },
  { label: "Riviera Maya", href: "/destinations/riviera-maya-indian-wedding/" },
  { label: "Los Cabos", href: "/destinations/los-cabos-indian-wedding/" },
  { label: "Jamaica", href: "/destinations/jamaica-indian-wedding/" },
  { label: "Punta Cana", href: "/destinations/punta-cana-indian-wedding/" },
]

const toolsSubItems: { label: string; href: string }[] = [
  { label: "All Planning Tools", href: "/planning-tools/" },
  { label: "Resort Contract Checklist", href: "/resort-contract-checklist/" },
  { label: "Budget Calculator", href: "/planning-tools/budget-tracker/" },
  { label: "Resort Strategy Matcher", href: "/planning-tools/strategy-matcher/" },
]

const navItems: { label: string; href: string; subItems?: { label: string; href: string }[] }[] = [
  { label: "Destinations", href: "/destinations/", subItems: destinationSubItems },
  { label: "Planning Services", href: "/destination-wedding-planning/" },
  { label: "India Shopping", href: "/buy-indian-wedding-outfits-from-india/" },
  { label: "Planning Tools", href: "/planning-tools/", subItems: toolsSubItems },
  { label: "Pricing", href: "/pricing/" },
  { label: "How It Works", href: "/how-it-works/" },
  { label: "Blog", href: "/blog/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Client Portal", href: "/portal/" },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const pathname = usePathname()

  const handleLinkClick = () => {
    setMobileMenuOpen(false)
    setOpenDropdown(null)
  }

  // Normalize both sides to trailing-slash form so "/services/" matches
  // when Next.js reports pathname as "/services" (client-side transitions
  // sometimes arrive without the slash).
  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" || pathname === ""
    }
    if (href === "/destinations/") {
      const norm = (p: string) => (p.endsWith("/") ? p : p + "/")
      return norm(pathname).startsWith("/destinations/")
    }
    if (href === "/planning-tools/") {
      const norm = (p: string) => (p.endsWith("/") ? p : p + "/")
      return norm(pathname).startsWith("/planning-tools/") || norm(pathname) === "/resort-contract-checklist/"
    }
    const norm = (p: string) => (p.endsWith("/") ? p : p + "/")
    return norm(pathname) === norm(href)
  }

  return (
    <header className="cv-site-header fixed left-0 right-0 z-50 bg-muted-rose/95 backdrop-blur-md border-b-2 border-brushed-gold">
      <nav className="mx-auto w-full max-w-[1600px] px-4 lg:px-6" aria-label="Main navigation">
        <div className="cv-navigation-row flex items-center justify-between gap-4">
          {/* Logo - Far Left with Two-Tone Styling */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="flex flex-col items-start group"
              onClick={handleLinkClick}
            >
              <span className="text-lg lg:text-xl min-[1440px]:text-2xl uppercase tracking-[0.14em] min-[1440px]:tracking-[0.18em] font-semibold text-[#1f1f1f] shrink-0">
                CEREMONY<span className="font-light text-[#7a6841]">VERSE</span>
              </span>
              <span className="hidden min-[1440px]:block text-[9px] uppercase tracking-[0.14em] text-[#5e4a40] mt-0.5">
                Destination Planning · India Shopping
              </span>
            </Link>
          </div>

          {/* Desktop Navigation - Center, vertically aligned */}
          <div className="hidden lg:flex min-w-0 flex-1 items-center justify-center px-1 min-[1440px]:px-3">
            <div className="flex items-center gap-0.5 min-[1440px]:gap-2">
              {navItems.map((item) =>
                item.subItems ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "inline-flex items-center gap-1 whitespace-nowrap px-1.5 min-[1440px]:px-2.5 py-2 text-xs min-[1440px]:text-sm font-medium transition-all duration-200",
                        isActive(item.href)
                          ? "text-brushed-gold"
                          : "text-midnight-navy hover:text-brushed-gold"
                      )}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      aria-expanded={openDropdown === item.label}
                    >
                      {item.label}
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    {openDropdown === item.label && (
                      <div className="absolute left-0 top-full z-50 w-60 rounded-xl border border-[#e6dfd5] bg-white py-2 shadow-lg">
                        {item.subItems.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={handleLinkClick}
                            className="block px-4 py-2 text-sm text-midnight-navy hover:bg-[#f9f6f3] hover:text-brushed-gold"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "whitespace-nowrap px-1.5 min-[1440px]:px-2.5 py-2 text-xs min-[1440px]:text-sm font-medium transition-all duration-200",
                      isActive(item.href)
                        ? "text-brushed-gold"
                        : "text-midnight-navy hover:text-brushed-gold"
                    )}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>
          </div>

          {/* CTA Buttons - Far Right */}
          <div className="hidden lg:inline-flex shrink-0 items-center gap-2 min-[1440px]:gap-3">
            <a
              href="https://wa.me/12153419990?text=Hello%20CeremonyVerse!%20I%20found%20your%20website%20and%20want%20to%20learn%20more."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-[1660px]:inline-flex items-center gap-2 px-5 py-3 font-bold text-base rounded-full text-white
                transition-all duration-300 hover:opacity-90"
              style={{ background: "#25D366" }}
              aria-label="Chat with us on WhatsApp"
            >
              <svg width="18" height="18" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                <path d="M16.001 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.257.59 4.458 1.71 6.4L3.2 28.8l6.528-1.707a12.734 12.734 0 006.273 1.707h.001c7.058 0 12.8-5.742 12.8-12.8S23.059 3.2 16.001 3.2zm5.835 15.547c-.32-.16-1.89-.933-2.183-1.04-.293-.107-.507-.16-.72.16-.213.32-.826 1.04-1.013 1.253-.187.213-.373.24-.693.08-.32-.16-1.35-.498-2.57-1.588-.95-.848-1.59-1.893-1.776-2.213-.187-.32-.02-.493.14-.653.147-.146.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.733-.986-2.373-.26-.626-.526-.54-.72-.55l-.613-.011c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667 0 1.573 1.147 3.093 1.307 3.307.16.213 2.257 3.447 5.467 4.827.764.33 1.36.527 1.825.674.767.244 1.466.21 2.02.127.616-.092 1.89-.773 2.157-1.52.267-.746.267-1.386.187-1.52-.08-.133-.293-.213-.613-.373z"/>
              </svg>
              WhatsApp
            </a>
            <Link
              href="/schedule/?from=site-navigation"
              className="hidden lg:inline-flex shrink-0 whitespace-nowrap px-3 min-[1440px]:px-5 py-2 min-[1440px]:py-2.5 bg-transparent text-midnight-navy border border-midnight-navy font-bold text-xs min-[1440px]:text-sm rounded-full
                transition-all duration-300
                hover:bg-brushed-gold hover:border-brushed-gold hover:text-white hover:shadow-[0_4px_20px_rgba(197,160,89,0.3)]"
            >
              <span className="hidden min-[1440px]:inline">Book a Free Consultation</span><span className="min-[1440px]:hidden">Book Consultation</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="flex-shrink-0 p-2 text-midnight-navy transition-colors hover:text-brushed-gold lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="max-h-[calc(100vh-var(--cv-announcement-height)-var(--cv-navigation-height))] overflow-y-auto border-t border-brushed-gold/30 py-6 animate-fade-in lg:hidden">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    onClick={handleLinkClick}
                    className={cn(
                      "block px-4 py-3 text-left text-lg font-medium transition-all duration-200",
                      isActive(item.href)
                        ? "text-brushed-gold"
                        : "text-midnight-navy hover:text-brushed-gold"
                    )}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                  {item.subItems && (
                    <div className="flex flex-col gap-1 pl-8 pb-2">
                      {item.subItems.slice(1).map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={handleLinkClick}
                          className="py-1.5 text-sm text-[#4d403a] hover:text-brushed-gold"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                href="/schedule/?from=mobile-navigation"
                onClick={handleLinkClick}
                className="mt-4 mx-4 px-6 py-3 bg-transparent text-midnight-navy border border-midnight-navy font-bold text-base rounded-full
                  hover:bg-brushed-gold hover:border-brushed-gold hover:text-white transition-all duration-300 text-center"
              >
                Book a Free Consultation
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

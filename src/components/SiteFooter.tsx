import { Link, useLocation } from "react-router-dom"

import { BrandLogo } from "@/components/BrandLogo"
import { JoinWaitlistButton } from "@/components/JoinWaitlistButton"
import { BRAND_EMAIL, LEGAL_CITY_LINE, LEGAL_COUNTRY, LEGAL_NAME, LEGAL_STREET } from "@/lib/brand"
import { cn } from "@/lib/utils"

const footerLinks = [
  { label: "Community", to: "/community" },
  { label: "Shop", to: "/shop" },
  { label: "Quiz", to: "/quiz" },
  { label: "Blog", to: "/blog" },
  { label: "Privacy", to: "/privacy" },
  { label: "Health Data", to: "/health-data" },
  { label: "Terms", to: "/terms" },
  { label: "Cookies", to: "/cookies" },
  { label: "Refunds", to: "/refunds" },
  { label: "Delete data", to: "/delete-data" },
]

export function SiteFooter() {
  const { pathname } = useLocation()
  const homeMobileBar = pathname === "/"

  return (
    <footer
      className={cn(
        "border-t border-border bg-surface",
        homeMobileBar && "pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] sm:pb-0",
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="space-y-3">
          <BrandLogo size="md" />
          <p className="max-w-xs text-sm leading-relaxed text-textMuted">
            A stigma-free community and quarterly care boxes for women navigating perimenopause and post menopause.
          </p>
          <a
            href={`mailto:${BRAND_EMAIL}`}
            className="inline-block text-sm text-textMuted transition-colors hover:text-primaryDark"
          >
            {BRAND_EMAIL}
          </a>
          <address className="max-w-xs text-sm not-italic leading-relaxed text-textMuted">
            {LEGAL_NAME}
            <br />
            {LEGAL_STREET}
            <br />
            {LEGAL_CITY_LINE}
            <br />
            {LEGAL_COUNTRY}
          </address>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-sm text-textMuted transition-colors hover:text-primaryDark"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-textMuted sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} {LEGAL_NAME}. Meno-Kit is its product.</p>
          <JoinWaitlistButton variant="ghost" className="h-auto p-0 text-xs text-textMuted hover:bg-transparent hover:text-primaryDark">
            Join the waitlist
          </JoinWaitlistButton>
        </div>
      </div>
    </footer>
  )
}

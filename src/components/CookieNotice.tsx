import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"

const STORAGE_KEY = "menokit_cookie_notice"

export function CookieNotice() {
  const { pathname } = useLocation()
  const [visible, setVisible] = useState(false)
  const aboveMobileBar = pathname === "/"

  useEffect(() => {
    try {
      setVisible(localStorage.getItem(STORAGE_KEY) !== "1")
    } catch {
      setVisible(true)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      className={`fixed inset-x-3 z-40 sm:inset-x-auto sm:right-4 sm:max-w-sm ${
        aboveMobileBar ? "bottom-[5.75rem] sm:bottom-4" : "bottom-4"
      }`}
    >
      <div className="rounded-2xl border border-border bg-surface p-4 shadow-[0_16px_40px_-24px_rgba(42,34,56,0.45)]">
        <p className="text-sm leading-relaxed text-textSoft">
          We use Google Analytics to see which pages people visit. This browser can also save your quiz progress so you can finish it later.{" "}
          <Link to="/cookies" className="font-medium text-primary hover:text-primaryDark">
            Cookie policy
          </Link>
        </p>
        <button
          type="button"
          className="mt-3 inline-flex h-10 items-center rounded-full bg-primaryDark px-4 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryDark/40"
          onClick={() => {
            try {
              localStorage.setItem(STORAGE_KEY, "1")
            } catch {
              // The notice can still close for this visit.
            }
            setVisible(false)
          }}
        >
          Got it
        </button>
      </div>
    </div>
  )
}

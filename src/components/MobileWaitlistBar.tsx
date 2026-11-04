import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"

import { JoinWaitlistButton } from "@/components/JoinWaitlistButton"
import { cn } from "@/lib/utils"

export function MobileWaitlistBar() {
  const { pathname } = useLocation()
  const showOnHome = pathname === "/"
  const [pastForm, setPastForm] = useState(false)

  useEffect(() => {
    if (!showOnHome) {
      setPastForm(false)
      return
    }

    const update = () => {
      const form = document.getElementById("waitlist")
      if (!form) {
        setPastForm(false)
        return
      }
      const header = document.querySelector("header")
      const headerBottom = header?.getBoundingClientRect().bottom ?? 0
      setPastForm(form.getBoundingClientRect().bottom <= headerBottom)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [showOnHome])

  if (!showOnHome) return null

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 sm:hidden",
        pastForm ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
      aria-hidden={!pastForm}
      inert={!pastForm}
    >
      <JoinWaitlistButton className="h-12 w-full" size="lg">
        Get notified
      </JoinWaitlistButton>
    </div>
  )
}

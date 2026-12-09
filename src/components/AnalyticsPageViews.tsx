import { useEffect, useRef } from "react"
import { useLocation } from "react-router-dom"

const MEASUREMENT_ID = "G-HKK6TM8K09"

type Gtag = (command: "config", measurementId: string, params?: Record<string, string>) => void

declare global {
  interface Window {
    gtag?: Gtag
  }
}

export function AnalyticsPageViews() {
  const { pathname, search } = useLocation()
  const skipInitial = useRef(true)

  useEffect(() => {
    if (skipInitial.current) {
      skipInitial.current = false
      return
    }

    window.gtag?.("config", MEASUREMENT_ID, {
      page_path: pathname + search,
      page_location: window.location.href,
      page_title: document.title,
    })
  }, [pathname, search])

  return null
}

import { Link } from "react-router-dom"

export default function CookiePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <Link to="/" className="text-sm font-medium text-primary hover:text-primaryDark">
          ← Back to Home
        </Link>

        <article className="mt-6 space-y-6 rounded-3xl border border-border bg-white p-6 text-text shadow-[0_16px_40px_-28px_rgba(77,68,128,0.35)] sm:p-8">
          <header className="space-y-2">
            <h1 className="text-3xl font-semibold text-[#27214B]">Cookie Policy</h1>
            <p className="text-sm text-textMuted">Effective Date: December 9, 2026</p>
          </header>

          <p>
            This policy explains the small amount of information this website stores in your browser. It sits alongside our{" "}
            <Link to="/privacy" className="text-primary hover:text-primaryDark">Privacy Policy</Link>.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">What we use</h2>
            <ul className="list-disc space-y-1 pl-5">
              <li>Quiz progress and the email and phone number you type on the quiz, saved in this browser so you can leave and come back on the same device.</li>
              <li>A note that you dismissed the cookie notice, so we do not show it again on this browser.</li>
              <li>
                Google Analytics and Google Tag Manager, which set cookies such as <span className="font-medium">_ga</span> so we can count visits and see which pages are opened. Google can receive your IP address, browser, and the page address. We do not send quiz answers or your email to Google Analytics.
              </li>
            </ul>
            <p>
              We do not use advertising cookies. The analytics cookies load with the site, so there is no separate accept or reject control.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">Fonts</h2>
            <p>
              Pages load Cormorant Garamond and DM Sans from Google Fonts. That request can share your IP address with Google. The fonts themselves are used under the SIL Open Font License. We do not send quiz answers or your email to Google Fonts.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">The app</h2>
            <p>
              The mobile app does not use this website cookie notice. It signs you in with Firebase Authentication and stores that session on your phone. See the Privacy Policy for what the app collects.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">How to clear it</h2>
            <p>
              You can clear site data for meno-kit.com in your browser settings. That removes the saved quiz draft on this device. It does not delete a quiz you already submitted. To delete that, use our{" "}
              <Link to="/delete-data" className="text-primary hover:text-primaryDark">data deletion page</Link>.
            </p>
          </section>
        </article>
      </div>
    </main>
  )
}

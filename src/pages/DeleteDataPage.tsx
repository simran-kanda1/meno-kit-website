import { Link } from "react-router-dom"

import { LEGAL_ADDRESS, LEGAL_NAME } from "@/lib/brand"

export default function DeleteDataPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <Link to="/" className="text-sm font-medium text-primary hover:text-primaryDark">
          ← Back to Home
        </Link>

        <article className="mt-6 space-y-6 rounded-3xl border border-border bg-white p-6 text-text shadow-[0_16px_40px_-28px_rgba(77,68,128,0.35)] sm:p-8">
          <header className="space-y-2">
            <h1 className="text-3xl font-semibold text-[#27214B]">Delete your data</h1>
            <p className="text-sm text-textMuted">Effective Date: November 4, 2026</p>
          </header>

          <p>
            You can ask us to delete the personal information we hold. We will respond within 30 days. We may ask you to confirm the request comes from you.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">Waitlist or quiz</h2>
            <p>
              Email{" "}
              <a className="text-primary hover:text-primaryDark" href="mailto:hello@meno-kit.com?subject=Delete%20my%20Meno-Kit%20data">
                hello@meno-kit.com
              </a>{" "}
              from the address you used, and say what you want deleted. That can include your waitlist signup, quiz answers, and welcome-email record.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">App account</h2>
            <p>
              In the app, open Profile, then Privacy & Safety, then Delete Account. You confirm with your password. That is fewer steps than creating the account.
            </p>
            <p>Deleting the account removes:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Your profile, including name, email, country, and date of birth</li>
              <li>Daily check-ins</li>
              <li>Medications and supplements you listed</li>
              <li>Photos you uploaded</li>
            </ul>
            <p>
              Posts other people replied to can stay up so the thread still reads clearly, with the author shown as a deleted account. A symptom summary you already shared with someone else is no longer in our hands.
            </p>
            <p>
              If you cannot get into the app, email hello@meno-kit.com from the account address and we will delete it for you.
            </p>
          </section>

          <p>
            {LEGAL_NAME}, {LEGAL_ADDRESS}. More detail is in the{" "}
            <Link to="/privacy" className="text-primary hover:text-primaryDark">Privacy Policy</Link>
            {" "}and{" "}
            <Link to="/health-data" className="text-primary hover:text-primaryDark">Consumer Health Data Notice</Link>.
          </p>
        </article>
      </div>
    </main>
  )
}

import { Link } from "react-router-dom"

import { BRAND_EMAIL, LEGAL_ADDRESS, LEGAL_NAME } from "@/lib/brand"

export default function HealthDataPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <Link to="/" className="text-sm font-medium text-primary hover:text-primaryDark">
          ← Back to Home
        </Link>

        <article className="mt-6 space-y-6 rounded-3xl border border-border bg-white p-6 text-text shadow-[0_16px_40px_-28px_rgba(77,68,128,0.35)] sm:p-8">
          <header className="space-y-2">
            <h1 className="text-3xl font-semibold text-[#27214B]">Consumer Health Data Notice</h1>
            <p className="text-sm text-textMuted">Effective Date: November 4, 2026</p>
          </header>

          <p>
            This notice is separate from our{" "}
            <Link to="/privacy" className="text-primary hover:text-primaryDark">Privacy Policy</Link>.
            It describes health-related details we collect. If you are in Canada, those details are personal information under PIPEDA, and {LEGAL_NAME} is not a health information custodian under Ontario's Personal Health Information Protection Act. If you are in a place with a consumer health data law, including Washington or Nevada, this notice also covers that law.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">Categories, and why we collect them</h2>
            <ul className="list-disc space-y-1 pl-5">
              <li>Menopause stage, so we know where you are in your journey when we follow up and so the app can show it the way you choose</li>
              <li>Age range on the website quiz, and date of birth on an app account, so we can confirm an account is for an adult and include age on a symptom summary you create</li>
              <li>Symptoms you select, so we can follow up and, if you buy a kit, help decide what belongs in the box</li>
              <li>Whether you want the kits, the app, both, or are just curious</li>
              <li>Daily check-ins: mood, sleep, energy, symptoms that day, bleeding or spotting, and notes</li>
              <li>Medications and supplements you choose to list, so they can appear on a summary you create</li>
              <li>Health details you choose to put in a community post, comment, photo, or email to us</li>
            </ul>
            <p>
              We collect this because you submitted the quiz, joined the waitlist, used the app, or wrote to us. We do not use it to advertise to you on other sites, and we do not sell it.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">Sources</h2>
            <p>We collect consumer health data from you. We do not buy it from data brokers.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">What we share, and with whom</h2>
            <p>We share these categories only as needed to run the Service:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Google Firebase, to store quiz, waitlist, and app data</li>
              <li>Microsoft, to deliver email from hello@meno-kit.com</li>
              <li>Other members, only for community posts, photos, and links you choose to publish</li>
              <li>A person or app you pick, only if you share a symptom summary or a post from your phone</li>
            </ul>
            <p>
              We do not share consumer health data with advertising networks, social networks, or data brokers. We have no affiliates that receive it. We do not sell consumer health data. Quiz answers, daily check-ins, and your medication list are not shown to other members. We do not send a symptom summary to a clinician unless you share the file yourself.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">Your rights</h2>
            <p>You can ask us to:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Confirm whether we are collecting or sharing your consumer health data, and to access it</li>
              <li>Delete it</li>
              <li>Withdraw consent for future collection</li>
              <li>Appeal our response</li>
            </ul>
            <p>
              Email {BRAND_EMAIL} with the address you used on the quiz, waitlist, or app. We may need to confirm it is you. We will respond within 30 days. Withdrawal does not require us to delete information the law tells us to keep, such as a record of a request itself. People in Canada can also complain to the Office of the Privacy Commissioner of Canada if they are not satisfied with our response.
            </p>
            <p>
              We will not collect a new category of consumer health data, or use it for a new purpose, without updating this notice and asking you first when the law requires that.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">Contact</h2>
            <p>{BRAND_EMAIL}</p>
            <p>
              {LEGAL_NAME}
              <br />
              {LEGAL_ADDRESS}
            </p>
          </section>
        </article>
      </div>
    </main>
  )
}

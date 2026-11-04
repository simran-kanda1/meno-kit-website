import { Link } from "react-router-dom"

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
            <p className="text-sm text-textMuted">Effective Date: November 3, 2026</p>
          </header>

          <p>
            This notice is separate from our{" "}
            <Link to="/privacy" className="text-primary hover:text-primaryDark">Privacy Policy</Link>.
            It describes consumer health data we collect, including under the Washington My Health My Data Act, the Nevada health data privacy law, and similar state laws.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">Categories, and why we collect them</h2>
            <ul className="list-disc space-y-1 pl-5">
              <li>Menopause stage, so we know where you are in your journey when we follow up</li>
              <li>Age range, for the same follow-up and, if you buy a kit, for context</li>
              <li>Symptoms you select, so we can follow up and, if you buy a kit, help decide what belongs in the box</li>
              <li>Whether you want the kits, the app, both, or are just curious</li>
              <li>Health details you choose to put in a community post, comment, or email to us</li>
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
              <li>Other members, only for community posts you choose to publish</li>
            </ul>
            <p>
              We do not share consumer health data with advertising networks, social networks, or data brokers. We have no affiliates that receive it. We do not sell consumer health data. Quiz answers are not shown to other members.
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
              Email hello@meno-kit.com with the address you used on the quiz or waitlist. We may need to confirm it is you. We will respond within 45 days. Withdrawal does not require us to delete information the law tells us to keep, such as a record of a request itself.
            </p>
            <p>
              We will not collect a new category of consumer health data, or use it for a new purpose, without updating this notice and asking you first when the law requires that.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">Contact</h2>
            <p>hello@meno-kit.com</p>
          </section>
        </article>
      </div>
    </main>
  )
}

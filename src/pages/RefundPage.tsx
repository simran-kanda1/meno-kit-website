import { Link } from "react-router-dom"

import { BRAND_EMAIL, LEGAL_ADDRESS, LEGAL_NAME } from "@/lib/brand"

export default function RefundPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <Link to="/" className="text-sm font-medium text-primary hover:text-primaryDark">
          ← Back to Home
        </Link>

        <article className="mt-6 space-y-6 rounded-3xl border border-border bg-white p-6 text-text shadow-[0_16px_40px_-28px_rgba(77,68,128,0.35)] sm:p-8">
          <header className="space-y-2">
            <h1 className="text-3xl font-semibold text-[#27214B]">Refund Policy</h1>
            <p className="text-sm text-textMuted">Effective Date: November 4, 2026</p>
          </header>

          <p>
            {LEGAL_NAME} operates Meno-Kit and does not sell kits or subscriptions yet. Joining the waitlist, taking the quiz, and creating an app account are free. There is nothing to refund today, and we do not add a fee that was not shown to you. Purchases by people in Canada are also covered by the consumer protection rules of their province.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">When orders open</h2>
            <ul className="list-disc space-y-1 pl-5">
              <li>The price, shipping, taxes, and any renewal will be shown before you pay.</li>
              <li>We will not charge you until you confirm an order.</li>
              <li>If a kit renews, checkout will say when you are charged again and how to cancel before that charge.</li>
              <li>Cancelling will not take more steps than signing up. You will be able to cancel from the same account you used to subscribe, or by emailing hello@meno-kit.com.</li>
            </ul>
            <p>
              We will update this page with the refund window before the first paid order. The same terms will appear at checkout. Until that update, email {BRAND_EMAIL} and we will handle a paid order that should not have been charged.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">App stores</h2>
            <p>
              If you later pay for something through Apple or Google, their refund rules apply to that charge. This page covers purchases made directly with Meno-Kit.
            </p>
          </section>

          <p>
            {LEGAL_NAME}
            <br />
            {LEGAL_ADDRESS}
          </p>
          <p>
            Related:{" "}
            <Link to="/terms" className="text-primary hover:text-primaryDark">Terms</Link>
            {" "}and{" "}
            <Link to="/privacy" className="text-primary hover:text-primaryDark">Privacy Policy</Link>.
          </p>
        </article>
      </div>
    </main>
  )
}

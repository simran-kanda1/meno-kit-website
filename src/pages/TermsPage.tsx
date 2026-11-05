import { Link } from "react-router-dom"

import { BRAND_EMAIL, LEGAL_ADDRESS, LEGAL_NAME } from "@/lib/brand"

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <Link to="/" className="text-sm font-medium text-primary hover:text-primaryDark">
          ← Back to Home
        </Link>

        <article className="mt-6 space-y-6 rounded-3xl border border-border bg-white p-6 text-text shadow-[0_16px_40px_-28px_rgba(77,68,128,0.35)] sm:p-8">
          <header className="space-y-2">
            <h1 className="text-3xl font-semibold text-[#27214B]">Terms and Conditions</h1>
            <p className="text-sm text-textMuted">Effective Date: November 4, 2026</p>
          </header>

          <p>
            These Terms and Conditions ("Terms") govern your use of the Meno-Kit website, mobile application, and related services (collectively, the "Service") operated by {LEGAL_NAME} ("we," "our," or "us"), a business in Mississauga, Ontario, Canada. Meno-Kit is the name of the Service. By accessing or using the Service, you agree to these Terms.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">1. Coming Soon / Pre-Launch</h2>
            <p>
              Meno-Kit is currently in a pre-launch phase. Features described on this site — including the community app, symptom quiz, and quarterly Meno Kits — may not yet be fully available. Waitlist signups and quiz submissions do not constitute a purchase or subscription until explicitly confirmed at launch.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">2. Eligibility</h2>
            <p>
              The Service is intended for adults. You must be at least 18 years old (or the age of majority in your jurisdiction) to use the Service. By using Meno-Kit, you represent that you meet this requirement. The app asks for your date of birth for this reason. You are responsible for keeping your password private.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">3. Health & Wellness Disclaimer</h2>
            <p>
              Meno-Kit provides community support, educational content, and wellness products. The Service is not intended to diagnose, treat, cure, or prevent any disease or medical condition. Information, member posts, product links, and products are not a substitute for professional medical advice, diagnosis, or treatment. A symptom summary you create in the app is a record of what you logged. It is not a diagnosis, and we do not send it to a clinician unless you share the file yourself. Always consult your healthcare provider before starting supplements or making health decisions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">4. Community Guidelines</h2>
            <p>
              Circles are communities where members can post text, photos, and links, and can reply, like, save, and share posts. You can appear under your name, your first name, or as anonymous. When using community features, you agree not to:
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Post harmful, harassing, or misleading content</li>
              <li>Share personal medical advice presented as professional guidance, or present a product link as advice from Meno-Kit</li>
              <li>Post someone else's private health information</li>
              <li>Violate others' privacy or intellectual property rights</li>
              <li>Use the Service for unlawful purposes</li>
            </ul>
            <p>We may remove content or suspend accounts that violate these guidelines.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">5. Quarterly Meno Kits (Future Purchases)</h2>
            <p>
              When kit subscriptions become available, the price, how often you are billed, shipping, cancellation, and refunds will be shown before you pay. We will not charge you until you confirm an order, and we will not add a fee that was not shown. If a kit renews automatically, the checkout page will say so, including when you will be charged again and how to cancel before that charge. Cancelling will not take more steps than signing up. The{" "}
              <Link to="/refunds" className="text-primary hover:text-primaryDark">Refund Policy</Link>
              {" "}explains what happens to a payment. Product contents may vary based on your symptom profile and availability.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">6. Intellectual Property</h2>
            <p>
              All content, branding, and materials on the Service are owned by Meno-Kit or our licensors. You may not copy, modify, or distribute our content without written permission.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">7. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, {LEGAL_NAME} is not liable for indirect, incidental, or consequential damages arising from your use of the Service. Our total liability shall not exceed the amount you paid us in the twelve months preceding the claim, or $100 Canadian if no purchase was made. Some consumer rights in your province cannot be waived, and those rights still apply.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">8. Privacy</h2>
            <p>
              Your use of the Service is also governed by our{" "}
              <Link to="/privacy" className="text-primary hover:text-primaryDark">Privacy Policy</Link>
              {" "}and{" "}
              <Link to="/health-data" className="text-primary hover:text-primaryDark">Consumer Health Data Notice</Link>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">9. Changes to These Terms</h2>
            <p>
              We may update these Terms from time to time. Continued use of the Service after changes are posted constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">10. Governing law</h2>
            <p>
              These Terms are governed by the laws of the Province of Ontario and the federal laws of Canada that apply there. Disputes will be brought in the courts of Ontario, unless a consumer protection law where you live requires a different forum.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">11. Contact</h2>
            <p>Questions about these Terms? Contact us at {BRAND_EMAIL}</p>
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

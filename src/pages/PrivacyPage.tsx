import { Link } from "react-router-dom"

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <Link to="/" className="text-sm font-medium text-primary hover:text-primaryDark">
          ← Back to Home
        </Link>

        <article className="mt-6 space-y-6 rounded-3xl border border-border bg-white p-6 text-text shadow-[0_16px_40px_-28px_rgba(77,68,128,0.35)] sm:p-8">
          <header className="space-y-2">
            <h1 className="text-3xl font-semibold text-[#27214B]">Privacy Policy for Meno-Kit</h1>
            <p className="text-sm text-textMuted">Effective Date: November 3, 2026</p>
          </header>

          <p>
            Meno-Kit ("we," "our," or "us") respects your privacy. This policy explains how we collect, use, and share information when you use the Meno-Kit website, waitlist, symptom quiz, emails, community app, and, when they launch, quarterly kits (together, the "Service").
          </p>
          <p>
            Meno-Kit is a community and product company. We are not a hospital, clinic, or health insurer, and this is not a HIPAA notice. The Service does not diagnose, treat, or replace care from your own clinician. Health-related details you share are also covered by our separate{" "}
            <Link to="/health-data" className="text-primary hover:text-primaryDark">Consumer Health Data Notice</Link>.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">1. Information we collect</h2>
            <p>We collect what you give us, plus a small amount of technical information needed to run the Service.</p>
            <h3 className="font-semibold">A. Waitlist and email</h3>
            <ul className="list-disc space-y-1 pl-5">
              <li>Email address</li>
              <li>Which page or form you used, and when you signed up</li>
              <li>Messages you send to hello@meno-kit.com, including if you tell us a signup is for a loved one</li>
            </ul>
            <p>
              If you share information about someone else, you are telling us you have their permission to do that.
            </p>
            <h3 className="font-semibold">B. Symptom quiz</h3>
            <ul className="list-disc space-y-1 pl-5">
              <li>Email address</li>
              <li>Menopause stage</li>
              <li>Age range</li>
              <li>Symptoms you select</li>
              <li>Whether you are interested in the kits, the app, both, or are just curious</li>
            </ul>
            <p>
              We save quiz progress in your browser (local storage) and in our database so you can come back and finish. We do not ask for your full date of birth, medical records, or insurance information.
            </p>
            <h3 className="font-semibold">C. Community app</h3>
            <p>If you use the community app, we collect the information that makes those features work:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Account details you provide, such as name, email, and username</li>
              <li>Posts, comments, likes, saves, and reports</li>
              <li>Notification settings and the push token needed to deliver notifications you turn on</li>
            </ul>
            <p>
              A post you mark anonymous is shown to other members without your name. We still keep it linked to your account on our side so we can moderate abuse and honor a deletion request.
            </p>
            <h3 className="font-semibold">D. Kits, when you can buy them</h3>
            <p>
              At checkout we will collect the details needed to bill and ship, such as your name, shipping address, and order. A payment processor will collect your card details. We do not store full card numbers on our own servers. The price, renewal terms, and how to cancel will be shown before you pay.
            </p>
            <h3 className="font-semibold">E. Technical information</h3>
            <ul className="list-disc space-y-1 pl-5">
              <li>Basic logs from our website host, such as browser type and the page requested, used to keep the site running</li>
              <li>The quiz email stored locally in your browser until you clear it</li>
            </ul>
            <p>
              We do not use advertising pixels, and we do not sell personal information or symptom information to advertisers, social networks, or data brokers. If that ever changes, we will update this policy first and ask where the law requires it.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">2. How we use information</h2>
            <ul className="list-disc space-y-1 pl-5">
              <li>Send the welcome email you asked for by joining the waitlist, and follow up about setting up a box</li>
              <li>Remember your quiz and use your answers to understand what you need</li>
              <li>If you later buy a kit, use your symptom profile to help choose what goes in it</li>
              <li>Run community features, notifications you opt into, and moderation</li>
              <li>Protect the Service, prevent abuse, and meet legal duties</li>
            </ul>
            <p>
              We do not use your symptoms, stage, age range, or quiz answers to target ads on other websites or apps.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">3. Who we share information with</h2>
            <p>We do not sell your personal information. We share it only with:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Google Firebase, which stores waitlist, quiz, and app data</li>
              <li>Microsoft, which sends email from hello@meno-kit.com</li>
              <li>Render, which hosts the website</li>
              <li>Expo, which delivers app push notifications if you turn them on</li>
              <li>A payment processor and shipping carrier, only once kits are for sale, and only as needed to take payment and deliver an order</li>
              <li>Other members, who can see community posts you choose to publish, not your quiz answers</li>
              <li>Authorities or advisors when the law requires it, or when we need to protect someone from harm</li>
              <li>A buyer of Meno-Kit, if the company is sold, under the same privacy promises</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">4. Health information</h2>
            <p>
              Stage, age range, symptoms, and health details you write in the community or in email are consumer health data. How we collect, use, and share that information, and how to access or delete it, is in the{" "}
              <Link to="/health-data" className="text-primary hover:text-primaryDark">Consumer Health Data Notice</Link>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">5. How long we keep it</h2>
            <p>
              We keep waitlist and quiz information until you ask us to delete it, or until we no longer need it to launch and provide the Service you signed up for. We then delete it or strip the details that identify you.
            </p>
            <p>
              If you delete an app account, we delete the profile tied to that account. Posts that other people replied to may stay up so the conversation still makes sense, with the author shown as a deleted account. Copies in backups are removed on our normal backup cycle.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">6. Your choices</h2>
            <p>You can email hello@meno-kit.com to:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Access the personal information we have about you</li>
              <li>Correct it</li>
              <li>Delete it, including quiz and waitlist records</li>
              <li>Stop waitlist emails</li>
              <li>Appeal a decision about a privacy request</li>
            </ul>
            <p>
              We will respond within 45 days. We may ask you to confirm the request comes from you. You can also use an authorized agent where your state allows it. We will not charge you a different price for using these rights.
            </p>
            <p>
              Depending on where you live, including California, you may also have the right to know what we collect and to opt out of sale or sharing. We do not sell personal information, and we do not share it for cross-context advertising.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">7. Email</h2>
            <p>
              Joining the waitlist is a request for us to email you. The first message confirms you are on the list and tells you how we will follow up. You can unsubscribe by replying or by emailing hello@meno-kit.com. We will not send you unrelated marketing without a way to opt out.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">8. Age</h2>
            <p>
              The Service is for adults 18 and older. We do not knowingly collect information from anyone under 18. If you believe we have, email us and we will delete it.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">9. Security</h2>
            <p>
              Waitlist and quiz records are stored in Firebase with rules that block public reads. No online service is perfectly secure, and we cannot promise that unauthorized access will never happen.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">10. Where information is processed</h2>
            <p>
              We and our providers, including Google and Microsoft, may process information in the United States and in other countries where those providers operate.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">11. Changes</h2>
            <p>
              We will post updates on this page with a new effective date. If we start using health information for a new purpose, we will update the Consumer Health Data Notice and, where the law requires it, ask you first.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">12. Contact</h2>
            <p>Privacy questions and requests: hello@meno-kit.com</p>
            <p>Website: https://meno-kit.com</p>
          </section>
        </article>
      </div>
    </main>
  )
}

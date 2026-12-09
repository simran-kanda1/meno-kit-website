import { Link } from "react-router-dom"

import { BRAND_EMAIL, LEGAL_ADDRESS, LEGAL_NAME } from "@/lib/brand"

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
            <p className="text-sm text-textMuted">Effective Date: December 9, 2026</p>
          </header>

          <p>
            Meno-Kit ("we," "our," or "us") respects your privacy. Meno-Kit is operated by {LEGAL_NAME}, a business in Mississauga, Ontario, Canada. This policy explains how we collect, use, and share information when you use the Meno-Kit website, waitlist, symptom quiz, emails, community app, and, when they launch, quarterly kits (together, the "Service").
          </p>
          <p>
            We handle personal information under Canada's Personal Information Protection and Electronic Documents Act (PIPEDA). We are a community and product business. We are not a hospital, clinic, or health insurer, we are not a health information custodian under Ontario's Personal Health Information Protection Act, and this is not a HIPAA notice. The Service does not diagnose, treat, or replace care from your own clinician. Health-related details you share are also covered by our separate{" "}
            <Link to="/health-data" className="text-primary hover:text-primaryDark">Consumer Health Data Notice</Link>.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">1. Information we collect</h2>
            <p>
              Yes. If you use the website or the app, we collect personal information. We collect what you give us, plus a small amount of technical information needed to run the Service. We do not use that information to train artificial intelligence models, and the Service does not run an AI feature on your data.
            </p>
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
              We save quiz progress in your browser (local storage) and in our database so you can come back and finish. The website quiz asks for an age range. It does not ask for a full date of birth, medical records, or insurance information.
            </p>
            <h3 className="font-semibold">C. Community app</h3>
            <p>If you create an app account, we collect:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>The name you enter. In circles you can appear under that name, your first name, or as anonymous.</li>
              <li>Email address</li>
              <li>A password, which Firebase Authentication uses to sign you in. We do not keep a copy of your password that we can read.</li>
              <li>Country</li>
              <li>Date of birth, so we can confirm the account is for an adult and include your age on a symptom summary you create</li>
              <li>Menopause stage and the symptoms you select</li>
              <li>Circles you join</li>
              <li>Posts you write, including text, photos, and links, plus replies, likes, saves, and reports</li>
              <li>Daily check-ins: how you felt, how you slept, your energy, symptoms that day, bleeding or spotting if you log it, and any note you add</li>
              <li>Medications and supplements you choose to list</li>
              <li>A kit waitlist signup, if you join it from the app</li>
              <li>Notification settings and the push token needed to deliver notifications you turn on</li>
            </ul>
            <p>
              A post you mark anonymous is shown to other members without your name. We still keep it linked to your account so we can moderate abuse and honor a deletion request.
            </p>
            <p>
              Your email, date of birth, country, check-ins, and medication list are not readable by other members. Check-ins and your medication list stay with your account. They are not posted to circles. You can create a symptom summary on your phone from your check-ins, profile, and medication list, then share that file yourself, for example with a clinician. We do not send that report to a doctor for you.
            </p>
            <h3 className="font-semibold">D. Kits, when you can buy them</h3>
            <p>
              At checkout we will collect the details needed to bill and ship, such as your name, shipping address, and order. A payment processor will collect your card details. We do not store full card numbers on our own servers. The price, renewal terms, and how to cancel will be shown before you pay.
            </p>
            <h3 className="font-semibold">E. Technical information</h3>
            <ul className="list-disc space-y-1 pl-5">
              <li>Basic logs from our website host, such as browser type and the page requested, used to keep the site running</li>
              <li>Google Analytics records of pages viewed, browser, and approximate location derived from IP, so we can see how the site is used. It does not receive quiz answers or email.</li>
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
              <li>Create your account, sign you in, and confirm the account is for an adult</li>
              <li>Show your posts in the circles you join, using the name setting you choose</li>
              <li>Save daily check-ins and let you make a symptom summary you can share yourself</li>
              <li>If you later buy a kit, use your symptom profile to help choose what goes in it</li>
              <li>Run community features, notifications you opt into, and moderation</li>
              <li>Protect the Service, prevent abuse, and meet legal duties</li>
            </ul>
            <p>
              We do not use your symptoms, stage, date of birth, check-ins, or quiz answers to target ads on other websites or apps.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">3. Who we share information with</h2>
            <p>We do not sell your personal information. We share it only with:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Google Firebase, which stores waitlist, quiz, and app data, and which handles app sign-in. Passwords are hashed by Firebase Authentication. We do not keep a readable copy.</li>
              <li>Google Fonts, which serves the typefaces on the website and can receive your IP address when a page loads. It does not receive your quiz answers or email.</li>
              <li>Google Analytics and Google Tag Manager, which measure website visits. They do not receive quiz answers or email.</li>
              <li>Microsoft, which sends email from hello@meno-kit.com</li>
              <li>Render, which hosts the website</li>
              <li>Expo, which delivers app push notifications if you turn them on</li>
              <li>A payment processor and shipping carrier, only once kits are for sale, and only as needed to take payment and deliver an order</li>
              <li>Other members, who can see the posts, photos, links, and replies you publish. Your password, check-ins, and medication list are not part of those posts, and quiz answers are not shown to other members.</li>
              <li>Whoever you choose if you share a post or a symptom summary from your phone. That share goes to the app or person you pick.</li>
              <li>Authorities or advisors when the law requires it, or when we need to protect someone from harm</li>
              <li>A buyer of Meno-Kit, if the company is sold, under the same privacy promises</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">4. Health information</h2>
            <p>
              Stage, symptoms, date of birth, daily check-ins, medications you list, and health details you write in the community or in email are consumer health data. How we collect, use, and share that information, and how to access or delete it, is in the{" "}
              <Link to="/health-data" className="text-primary hover:text-primaryDark">Consumer Health Data Notice</Link>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">5. How long we keep it</h2>
            <p>
              We keep waitlist, quiz, account, check-in, and medication information until you ask us to delete it, or until we no longer need it to provide the Service. We then delete it or strip the details that identify you. A symptom summary you share lives wherever you sent it.
            </p>
            <p>
              If you delete an app account, we delete the profile, check-ins, medication list, and photos you uploaded. Posts that other people replied to may stay up so the conversation still makes sense, with the author shown as a deleted account and the photo removed. Copies in backups are removed on our normal backup cycle. You can start a request from the{" "}
              <Link to="/delete-data" className="text-primary hover:text-primaryDark">deletion page</Link>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">6. Your choices</h2>
            <p>You can email hello@meno-kit.com to:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Access the personal information we have about you</li>
              <li>Correct it</li>
              <li>Delete it, including quiz, waitlist, check-in, and account records</li>
              <li>Stop waitlist emails</li>
              <li>Appeal a decision about a privacy request</li>
            </ul>
            <p>
              We will respond within 30 days. We may ask you to confirm the request comes from you. You can withdraw consent for further use, subject to legal limits and what we need to finish a request you already made. You can also use an authorized agent where your local law allows it. We will not charge you a different price for using these rights.
            </p>
            <p>
              If you are in Canada and you are not satisfied with our response, you can contact the Office of the Privacy Commissioner of Canada. If you are in Quebec, you can also contact the Commission d'accès à l'information du Québec.
            </p>
            <p>
              If you live in the United States, including California, you may also have the right to know what we collect and to opt out of sale or sharing. We do not sell personal information, and we do not share it for cross-context advertising.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">7. Email</h2>
            <p>
              Joining the waitlist is your consent for us to email you, including under Canada's Anti-Spam Legislation. Each commercial email identifies {LEGAL_NAME}, includes our mailing address, and includes an unsubscribe link. The first message confirms you are on the list and tells you how we will follow up. You can also reply or email {BRAND_EMAIL}. We honor unsubscribe requests within 10 business days. We will not send you unrelated marketing without a way to opt out.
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
              Waitlist and quiz records are not publicly readable. App profiles, check-ins, and medication lists are readable by that member and by an admin, not by other members. Photos you attach to a published post are visible with that post. No online service is perfectly secure, and we cannot promise that unauthorized access will never happen.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[#27214B]">10. Where information is processed</h2>
            <p>
              {LEGAL_NAME} is in Canada. Google and Microsoft may process information in the United States and in other countries where they operate, so that they can store the Service and send email. They do that for us. We remain responsible for that information under PIPEDA.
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
            <p>Privacy questions and requests: {BRAND_EMAIL}</p>
            <p>
              {LEGAL_NAME}
              <br />
              {LEGAL_ADDRESS}
            </p>
            <p>Website: https://meno-kit.com</p>
          </section>
        </article>
      </div>
    </main>
  )
}

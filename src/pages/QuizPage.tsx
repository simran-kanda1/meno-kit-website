import { useMemo, useState } from "react"
import { addDoc, collection, doc, serverTimestamp, setDoc } from "firebase/firestore"
import { CheckCircle2, Loader2 } from "lucide-react"
import { Link } from "react-router-dom"

import { BrandLogo } from "@/components/BrandLogo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { db } from "@/lib/firebase"
import { isValidEmail, isValidPhone, normalizePhone } from "@/lib/contact"
import { emailToDocId, loadQuizDraft, saveQuizDraft } from "@/lib/quiz-utils"

const stages = ["Not sure", "Perimenopause", "Menopause", "Postmenopause"]
const ageRanges = ["Under 40", "40-45", "46-50", "51-55", "56+"]
const symptoms = [
  "Hot flashes", "Night sweats", "Sleep problems", "Anxiety", "Brain fog",
  "Fatigue", "Mood swings", "Weight changes", "Joint pain", "Low libido",
]
const interestOptions = [
  "Yes, very interested in quarterly kits",
  "Interested in the community app",
  "Interested in both",
  "Just curious for now",
]

type StepId = "contact" | "stage" | "age" | "symptoms" | "interest"

const steps: { id: StepId; title: string; subtitle?: string }[] = [
  { id: "contact", title: "Let's start with your email and phone number", subtitle: "We'll save your progress in this browser so you can come back." },
  { id: "stage", title: "What stage are you in?", subtitle: "Help us understand where you are in your journey." },
  { id: "age", title: "What's your age range?", subtitle: "This helps us personalize recommendations." },
  { id: "symptoms", title: "Which symptoms are you experiencing?", subtitle: "Select all that apply." },
  { id: "interest", title: "What are you most excited about?", subtitle: "Community, kits, or both." },
]

export default function QuizPage() {
  const [step, setStep] = useState(() => {
    const draft = loadQuizDraft()
    const saved = draft?.currentStep ?? 0
    const hasContact = isValidEmail(draft?.email ?? "") && isValidPhone(draft?.phone ?? "")
    if (!hasContact) return 0
    return saved >= 0 && saved < steps.length ? saved : 0
  })
  const [email, setEmail] = useState(() => loadQuizDraft()?.email ?? "")
  const [phone, setPhone] = useState(() => loadQuizDraft()?.phone ?? "")
  const [stage, setStage] = useState(() => loadQuizDraft()?.stage ?? "")
  const [ageRange, setAgeRange] = useState(() => loadQuizDraft()?.ageRange ?? "")
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(() => loadQuizDraft()?.symptoms ?? [])
  const [interest, setInterest] = useState(() => loadQuizDraft()?.interest ?? "")
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const current = steps[step]
  const progress = ((step + 1) / steps.length) * 100
  const emailValid = useMemo(() => isValidEmail(email), [email])
  const phoneValid = useMemo(() => isValidPhone(phone), [phone])

  const saveProgress = async (nextStep: number) => {
    if (!emailValid || !phoneValid) return
    setSaving(true)
    const normalizedEmail = email.trim().toLowerCase()
    const normalizedPhone = normalizePhone(phone)
    saveQuizDraft({
      email: normalizedEmail,
      phone: normalizedPhone,
      stage,
      ageRange,
      symptoms: selectedSymptoms,
      interest,
      currentStep: nextStep,
    })
    try {
      const docId = emailToDocId(normalizedEmail)
      await setDoc(
        doc(db, "quiz_progress", docId),
        {
          email: normalizedEmail,
          phone: normalizedPhone,
          stage,
          ageRange,
          symptoms: selectedSymptoms,
          interest,
          currentStep: nextStep,
          progress: ((nextStep + 1) / steps.length) * 100,
          isComplete: false,
          lastUpdated: serverTimestamp(),
        },
        { merge: true },
      )
    } catch (error) {
      console.error(error)
    } finally {
      setSaving(false)
    }
  }

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom],
    )
  }

  const canContinue = () => {
    switch (current.id) {
      case "contact": return emailValid && phoneValid
      case "stage": return !!stage
      case "age": return !!ageRange
      case "symptoms": return selectedSymptoms.length > 0
      case "interest": return !!interest
      default: return false
    }
  }

  const handleSubmit = async () => {
    if (!emailValid || !phoneValid) {
      setStep(0)
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
    setLoading(true)
    try {
      const normalizedEmail = email.trim().toLowerCase()
      const normalizedPhone = normalizePhone(phone)
      const docId = emailToDocId(normalizedEmail)
      await addDoc(collection(db, "quiz_submissions"), {
        email: normalizedEmail,
        phone: normalizedPhone,
        stage,
        ageRange,
        symptoms: selectedSymptoms,
        interest,
        source: "coming-soon-quiz",
        createdAt: serverTimestamp(),
      })
      await addDoc(collection(db, "waitlist_signups"), {
        email: normalizedEmail,
        phone: normalizedPhone,
        source: "quiz-completion",
        createdAt: serverTimestamp(),
      })
      await setDoc(
        doc(db, "quiz_progress", docId),
        {
          email: normalizedEmail,
          phone: normalizedPhone,
          stage,
          ageRange,
          symptoms: selectedSymptoms,
          interest,
          currentStep: steps.length - 1,
          progress: 100,
          isComplete: true,
          completedAt: serverTimestamp(),
          lastUpdated: serverTimestamp(),
        },
        { merge: true },
      )
      saveQuizDraft({
        email: normalizedEmail,
        phone: normalizedPhone,
        stage,
        ageRange,
        symptoms: selectedSymptoms,
        interest,
        currentStep: steps.length - 1,
      })
      setSubmitted(true)
      window.scrollTo({ top: 0, behavior: "smooth" })
    } catch (error) {
      console.error(error)
      alert("Could not save your responses. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleNext = async () => {
    if (step < steps.length - 1) {
      const nextStep = step + 1
      await saveProgress(nextStep)
      setStep(nextStep)
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      void handleSubmit()
    }
  }

  const handleBack = async () => {
    const prev = Math.max(0, step - 1)
    await saveProgress(prev)
    setStep(prev)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-success/15">
            <CheckCircle2 className="h-8 w-8 text-success" />
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#27214B]">You are on the list</h1>
          <p className="mt-3 text-textSoft">
            Thank you for sharing your journey. We will notify you at <strong>{email}</strong> and <strong>{normalizePhone(phone)}</strong> when we launch.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/shop"><Button>Preview the Kits</Button></Link>
            <Link to="/community"><Button variant="secondary">Community Preview</Button></Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="border-b border-border/80 bg-lavender/30 px-4 py-10 text-center sm:px-8">
        <BrandLogo size="lg" link={false} className="mx-auto" />
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-primary">Symptom profile</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[#27214B] sm:text-4xl">
          Help us build your Meno-Kit
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-textSoft">
          Five minutes. No commitment. Your progress is saved automatically.
        </p>
        <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-textMuted">
          Your answers can include health information. We use them to follow up and, if you later buy a kit, to help shape the box. We do not sell them or share them with advertisers. See our{" "}
          <Link to="/privacy" className="text-primary hover:text-primaryDark">Privacy Policy</Link>
          {" "}and{" "}
          <Link to="/health-data" className="text-primary hover:text-primaryDark">Consumer Health Data Notice</Link>.
        </p>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <div className="mb-6">
              <div className="mb-2 flex justify-between text-xs text-textMuted">
                <span>Step {step + 1} of {steps.length}</span>
                <span className="inline-flex items-center gap-2">
                  {saving && (
                    <>
                      <Loader2 className="h-3 w-3 animate-spin" />
                      Saving
                    </>
                  )}
                  {!saving && `${Math.round(progress)}%`}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-primaryLight">
                <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="rounded-2xl border border-primary/15 bg-white p-6 shadow-[0_16px_40px_-28px_rgba(123,92,246,0.45)] sm:p-8">
              <h2 className="text-xl font-semibold text-[#27214B]">{current.title}</h2>
              {current.subtitle && <p className="mt-1 text-sm text-textSoft">{current.subtitle}</p>}

              <div className="mt-6 space-y-3">
                {current.id === "contact" && (
                  <div className="space-y-4">
                    <label className="block text-sm font-medium text-[#27214B]">
                      Email
                      <Input
                        type="email"
                        placeholder="you@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        className="mt-1.5 h-12"
                      />
                    </label>
                    <label className="block text-sm font-medium text-[#27214B]">
                      Phone number
                      <Input
                        type="tel"
                        placeholder="Phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        autoComplete="tel"
                        className="mt-1.5 h-12"
                      />
                    </label>
                    <p className="text-xs text-textMuted">Include your area code. We save both so we can follow up.</p>
                  </div>
                )}
                {current.id === "stage" && stages.map((s) => (
                  <button key={s} type="button" onClick={() => setStage(s)} className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors ${stage === s ? "border-primary bg-primaryLight font-medium text-primaryDark" : "border-border hover:border-primary/30"}`}>{s}</button>
                ))}
                {current.id === "age" && ageRanges.map((a) => (
                  <button key={a} type="button" onClick={() => setAgeRange(a)} className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors ${ageRange === a ? "border-primary bg-primaryLight font-medium text-primaryDark" : "border-border hover:border-primary/30"}`}>{a}</button>
                ))}
                {current.id === "symptoms" && (
                  <div className="flex flex-wrap gap-2">
                    {symptoms.map((s) => (
                      <button key={s} type="button" onClick={() => toggleSymptom(s)} className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${selectedSymptoms.includes(s) ? "border-primary bg-chipActive text-white" : "border-border bg-chipBg text-primaryDark hover:border-primary/30"}`}>{s}</button>
                    ))}
                  </div>
                )}
                {current.id === "interest" && interestOptions.map((o) => (
                  <button key={o} type="button" onClick={() => setInterest(o)} className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors ${interest === o ? "border-primary bg-primaryLight font-medium text-primaryDark" : "border-border hover:border-primary/30"}`}>{o}</button>
                ))}
              </div>

              <div className="mt-8 flex justify-between gap-3">
                <Button variant="ghost" onClick={() => void handleBack()} disabled={step === 0}>Back</Button>
                <Button onClick={() => void handleNext()} disabled={!canContinue() || loading || saving}>
                  {step === steps.length - 1 ? (loading ? "Submitting..." : "Complete") : "Continue"}
                </Button>
              </div>
            </div>
      </div>
    </main>
  )
}

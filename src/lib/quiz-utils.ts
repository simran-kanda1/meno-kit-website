export function emailToDocId(email: string) {
  return email.toLowerCase().trim().replace(/[^a-zA-Z0-9]/g, "_")
}

export const QUIZ_EMAIL_KEY = "menokit_quiz_email"
export const QUIZ_DRAFT_KEY = "menokit_quiz_draft"

export type QuizDraft = {
  email: string
  phone: string
  stage: string
  ageRange: string
  symptoms: string[]
  interest: string
  currentStep: number
}

export function loadQuizDraft(): QuizDraft | null {
  try {
    const raw = localStorage.getItem(QUIZ_DRAFT_KEY)
    if (!raw) return null
    const data = JSON.parse(raw) as Partial<QuizDraft>
    if (typeof data.email !== "string") return null
    return {
      email: data.email,
      phone: typeof data.phone === "string" ? data.phone : "",
      stage: typeof data.stage === "string" ? data.stage : "",
      ageRange: typeof data.ageRange === "string" ? data.ageRange : "",
      symptoms: Array.isArray(data.symptoms) ? data.symptoms.filter((item) => typeof item === "string") : [],
      interest: typeof data.interest === "string" ? data.interest : "",
      currentStep: typeof data.currentStep === "number" ? data.currentStep : 0,
    }
  } catch {
    return null
  }
}

export function saveQuizDraft(draft: QuizDraft) {
  localStorage.setItem(QUIZ_EMAIL_KEY, draft.email)
  localStorage.setItem(QUIZ_DRAFT_KEY, JSON.stringify(draft))
}

import { addDoc, collection, serverTimestamp } from "firebase/firestore"

import { isValidEmail, isValidPhone, normalizePhone } from "@/lib/contact"
import { db } from "@/lib/firebase"

export async function submitWaitlistSignup(
  contact: { email?: string; phone?: string },
  source: string,
) {
  const email = (contact.email ?? "").trim().toLowerCase()
  const phone = contact.phone ? normalizePhone(contact.phone) : ""
  const emailOk = isValidEmail(email)
  const phoneOk = isValidPhone(phone)

  if (!emailOk && !phoneOk) {
    throw new Error("Enter a valid phone number or email.")
  }

  await addDoc(collection(db, "waitlist_signups"), {
    email: emailOk ? email : "",
    phone: phoneOk ? phone : "",
    source,
    createdAt: serverTimestamp(),
  })
}

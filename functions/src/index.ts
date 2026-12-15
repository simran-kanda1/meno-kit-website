import { initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore, Timestamp } from "firebase-admin/firestore";
import { logger } from "firebase-functions";
import { defineSecret } from "firebase-functions/params";
import { onDocumentCreated } from "firebase-functions/v2/firestore";

import { sendOutlookMail } from "./outlook-mail";
import { buildWelcomeEmail } from "./welcome-email";

initializeApp();

const msTenantId = defineSecret("MS_TENANT_ID");
const msClientId = defineSecret("MS_CLIENT_ID");
const msClientSecret = defineSecret("MS_CLIENT_SECRET");

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const CLAIM_WINDOW_MS = 90_000;

function emailToDocId(email: string) {
  return email.toLowerCase().trim().replace(/[^a-zA-Z0-9]/g, "_");
}

function startedAtMillis(value: unknown) {
  return value instanceof Timestamp ? value.toMillis() : 0;
}

function phoneToDocId(phone: string) {
  return phone.replace(/[^0-9]/g, "");
}

/** Phone-only signups are queued here so someone can text them by hand. */
async function queueManualText(phone: string, source: string, signupId: string) {
  const docId = phoneToDocId(phone);
  if (!docId) return;

  const ref = getFirestore().collection("manual_signups").doc(docId);
  const existing = await ref.get();
  if (existing.exists && existing.data()?.status === "sent") {
    logger.info("Manual text already sent for this number", { signupId });
    return;
  }

  if (existing.exists) {
    await ref.set(
      {
        phone,
        source,
        signupId,
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true },
    );
    return;
  }

  await ref.set({
    phone,
    source,
    signupId,
    status: "pending",
    createdAt: FieldValue.serverTimestamp(),
  });
  logger.info("Queued phone signup for a manual text", { signupId });
}

/**
 * Sends the waitlist welcome note from hello@meno-kit.com whenever a
 * waitlist_signups document is created. Each address receives the email once.
 *
 * Requires Microsoft Graph application permission Mail.Send, and these
 * Secret Manager values: MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET.
 */
export const sendWaitlistWelcome = onDocumentCreated(
  {
    document: "waitlist_signups/{signupId}",
    region: "us-central1",
    secrets: [msTenantId, msClientId, msClientSecret],
    timeoutSeconds: 60,
    memory: "256MiB",
    retry: true,
  },
  async (event) => {
    const snapshot = event.data;
    if (!snapshot) {
      logger.warn("Waitlist signup event had no data");
      return;
    }

    const data = snapshot.data();
    const email = typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
    const phone = typeof data.phone === "string" ? data.phone.trim() : "";
    const source = typeof data.source === "string" ? data.source : "waitlist";

    if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      if (phone) {
        await queueManualText(phone, source, event.params.signupId);
        logger.info("Waitlist signup used a phone number, skipping welcome email", {
          signupId: event.params.signupId,
        });
        return;
      }
      logger.error("Waitlist signup did not include a usable email", {
        signupId: event.params.signupId,
      });
      return;
    }

    const db = getFirestore();
    const sendRef = db.collection("waitlist_welcome_emails").doc(emailToDocId(email));

    const claim = await db.runTransaction(async (tx) => {
      const existing = await tx.get(sendRef);
      const current = existing.data();

      if (current?.status === "sent") return "skip" as const;

      const startedAt = startedAtMillis(current?.startedAt);
      if (current?.status === "sending" && Date.now() - startedAt < CLAIM_WINDOW_MS) {
        return "skip" as const;
      }

      tx.set(
        sendRef,
        {
          email,
          source,
          signupId: event.params.signupId,
          status: "sending",
          startedAt: FieldValue.serverTimestamp(),
        },
        { merge: true },
      );
      return "send" as const;
    });

    if (claim === "skip") {
      logger.info("Welcome email already sent or in progress", { email });
      return;
    }

    const { subject, html } = buildWelcomeEmail(source);

    try {
      await sendOutlookMail({
        tenantId: msTenantId.value(),
        clientId: msClientId.value(),
        clientSecret: msClientSecret.value(),
        to: email,
        subject,
        html,
      });

      await sendRef.set(
        {
          status: "sent",
          subject,
          sentAt: FieldValue.serverTimestamp(),
        },
        { merge: true },
      );
      logger.info("Welcome email sent", { email, signupId: event.params.signupId });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown mail error";
      await sendRef.set(
        {
          status: "error",
          error: message.slice(0, 500),
          failedAt: FieldValue.serverTimestamp(),
        },
        { merge: true },
      );
      logger.error("Failed to send welcome email", { email, message });
      throw error;
    }
  },
);

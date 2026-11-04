# Meno-Kit Website

Coming-soon site for Meno-Kit — community, quarterly kits, quiz, and waitlist.

## Local development

```bash
npm install
cp .env.example .env
npm run dev
```

Fill in Firebase values in `.env` (see `.env.example`).

## Deploy on Render

1. Push this repo to GitHub.
2. In [Render](https://render.com), create a **Static Site** and connect the repo.
3. Render will pick up `render.yaml`, or set manually:
   - **Build command:** `npm ci && npm run build`
   - **Publish directory:** `dist`
4. Add environment variables in Render (same as `.env.example`, prefixed with `VITE_`).
5. Deploy.

### Client-side routing (reload fix)

This app uses React Router. Direct visits and reloads on routes like `/blog` need every path to serve `index.html`. That is configured via:

- `render.yaml` rewrite rules
- `public/_redirects` (copied into `dist` on build)

Without those, refreshing a subpage on Render returns **Not Found**.

## Firebase / Firestore

The site writes to three collections (no user login):

| Collection | Purpose |
|------------|---------|
| `waitlist_signups` | Email signups from landing page, modal, quiz completion |
| `quiz_submissions` | Completed quiz responses |
| `quiz_progress` | In-progress quiz answers. The site can save them; only admins can read them. The browser keeps a local copy so someone can resume. |

### Fix "Missing or insufficient permissions"

Firestore blocks writes by default. Deploy the rules in `firestore.rules`:

**Option A — Firebase Console**

1. Open [Firebase Console](https://console.firebase.google.com) → project **menokit-fda88**
2. **Firestore Database** → **Rules**
3. Paste the contents of `firestore.rules` from this repo
4. Click **Publish**

**Option B — CLI**

```bash
npx firebase-tools@latest login
npx firebase-tools@latest deploy --only firestore:rules --project menokit-fda88
```

### Render environment variables

Set all `VITE_FIREBASE_*` vars in the Render dashboard (same values as `.env`). Rebuild after adding them.

## Waitlist welcome email

`functions/` sends a welcome note from **hello@meno-kit.com** when a document is created in `waitlist_signups` (homepage, modal, or quiz completion). Each email address receives it once. Quiz completions get a slightly different note, since they already filled out the quiz.

The mailbox is Microsoft 365 / Outlook, so the function sends through Microsoft Graph — not the website, and not a stored password. Cloud Functions need the **Blaze** plan.

### One-time Outlook setup

1. In [Microsoft Entra admin center](https://entra.microsoft.com) → **App registrations** → **New registration**. Name it something like `Meno-Kit waitlist mail`. Leave the redirect URI empty.
2. Copy the **Application (client) ID** and **Directory (tenant) ID**.
3. **Certificates & secrets** → **New client secret**. Copy the secret value immediately.
4. **API permissions** → **Add a permission** → **Microsoft Graph** → **Application permissions** → `Mail.Send` → **Grant admin consent**.
5. Optional, and worth doing: limit that app so it can send only as `hello@meno-kit.com` (an Exchange Online application access policy), rather than as every mailbox in the tenant.

### Deploy the function

From the repo root, after `functions` dependencies are installed:

```bash
cd functions && npm install && cd ..
npx -y firebase-tools@latest functions:secrets:set MS_TENANT_ID --project menokit-fda88
npx -y firebase-tools@latest functions:secrets:set MS_CLIENT_ID --project menokit-fda88
npx -y firebase-tools@latest functions:secrets:set MS_CLIENT_SECRET --project menokit-fda88
npx -y firebase-tools@latest deploy --only functions --project menokit-fda88
```

A copy of each sent message is saved in the Outlook Sent folder. Delivery status is stored in `waitlist_welcome_emails` (admin only).

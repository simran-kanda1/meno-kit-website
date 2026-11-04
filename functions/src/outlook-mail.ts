const FROM_EMAIL = "hello@meno-kit.com";
const FROM_NAME = "Meno-Kit";

type SendOutlookMailInput = {
  tenantId: string;
  clientId: string;
  clientSecret: string;
  to: string;
  subject: string;
  html: string;
};

type TokenResponse = {
  access_token?: string;
  error?: string;
  error_description?: string;
};

function assertSafeTenant(tenantId: string) {
  if (!/^[A-Za-z0-9.-]{1,128}$/.test(tenantId)) {
    throw new Error("MS_TENANT_ID is not a valid tenant id or domain.");
  }
}

async function graphAccessToken(tenantId: string, clientId: string, clientSecret: string) {
  assertSafeTenant(tenantId);

  const response = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        scope: "https://graph.microsoft.com/.default",
        grant_type: "client_credentials",
      }),
    },
  );

  const payload = (await response.json()) as TokenResponse;
  if (!response.ok || !payload.access_token) {
    const detail = payload.error_description || payload.error || response.statusText;
    throw new Error(`Outlook token request failed (${response.status}): ${detail}`);
  }

  return payload.access_token;
}

export async function sendOutlookMail(input: SendOutlookMailInput) {
  const accessToken = await graphAccessToken(input.tenantId, input.clientId, input.clientSecret);

  const response = await fetch(
    `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(FROM_EMAIL)}/sendMail`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: {
          subject: input.subject,
          body: {
            contentType: "HTML",
            content: input.html,
          },
          from: {
            emailAddress: {
              address: FROM_EMAIL,
              name: FROM_NAME,
            },
          },
          replyTo: [
            {
              emailAddress: {
                address: FROM_EMAIL,
                name: FROM_NAME,
              },
            },
          ],
          toRecipients: [
            {
              emailAddress: {
                address: input.to,
              },
            },
          ],
        },
        saveToSentItems: true,
      }),
    },
  );

  if (!response.ok) {
    const detail = (await response.text()).slice(0, 500);
    throw new Error(`Outlook sendMail failed (${response.status}): ${detail}`);
  }
}

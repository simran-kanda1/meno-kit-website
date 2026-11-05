const SITE_URL = "https://www.meno-kit.com";
const QUIZ_URL = `${SITE_URL}/quiz`;
const LOGO_URL = `${SITE_URL}/menokit-logo.png`;

const FROM_EMAIL = "hello@meno-kit.com";
const LEGAL_NAME = "Simvana Digital Agency";
const LEGAL_ADDRESS = "5292 Forest Hill Drive, Mississauga, ON L5M 5B6, Canada";

type WelcomeCopy = {
  subject: string;
  preheader: string;
  headline: string;
  lead: string;
  promise: string;
  body: string;
  buttonLabel: string;
};

const PROMISE =
  "Someone from our team will be in touch in the next 24 hours to help you set up your box and understand your needs.";

function copyFor(source: string): WelcomeCopy {
  if (source === "quiz-completion") {
    return {
      subject: "Thank you for joining the Meno-Kit waitlist",
      preheader: "We'll be in touch in the next 24 hours to help you set up your box.",
      headline: "Thank you for joining our waitlist.",
      lead: "And thank you for sharing your symptoms and where you are in your menopause journey.",
      promise: PROMISE,
      body: "If you'd like to add anything else, you can revisit the quiz anytime. You can tell us if this is for a loved one, and whether you're interested in the boxes, the app, or both.",
      buttonLabel: "Revisit the quiz",
    };
  }

  return {
    subject: "Thank you for joining the Meno-Kit waitlist",
    preheader:
      "We'll be in touch in the next 24 hours. In the meantime, tell us about your symptoms.",
    headline: "Thank you for joining our waitlist.",
    lead: "",
    promise: PROMISE,
    body: "In the meantime, feel free to fill out our quiz. Tell us about your symptoms and where you are in your menopause journey — or let us know if this is for a loved one, and whether you're interested in the boxes, the app, or both.",
    buttonLabel: "Fill out the quiz",
  };
}

function paragraph(text: string, marginBottom = "16px"): string {
  if (!text) return "";
  return `<p style="margin:0 0 ${marginBottom};font-family:'DM Sans','Segoe UI',Helvetica,Arial,sans-serif;font-size:16px;line-height:1.65;color:#574F63;">${text}</p>`;
}

export function buildWelcomeEmail(source: string): { subject: string; html: string } {
  const copy = copyFor(source);

  const html = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light only" />
  <meta name="supported-color-schemes" content="light" />
  <title>${copy.subject}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
</head>
<body style="margin:0;padding:0;background-color:#F5F0E8;color:#2A2238;">
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${copy.preheader}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#F5F0E8;">
    <tr>
      <td align="center" style="padding:36px 16px;">
        <table role="presentation" align="center" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;width:100%;margin:0 auto;">
          <tr>
            <td align="center" style="padding:0 0 22px;">
              <a href="${SITE_URL}" style="text-decoration:none;">
                <img src="${LOGO_URL}" width="72" height="67" alt="Meno-Kit" style="display:block;border:0;outline:none;width:72px;height:auto;" />
              </a>
              <p style="margin:12px 0 0;font-family:'DM Sans','Segoe UI',Helvetica,Arial,sans-serif;font-size:13px;font-weight:600;letter-spacing:0.22em;text-transform:uppercase;color:#B8A0D4;">Meno-Kit</p>
            </td>
          </tr>
          <tr>
            <td style="background-color:#FFFCF8;border:1px solid #D9CFE6;border-radius:28px;overflow:hidden;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td height="6" style="height:6px;line-height:6px;font-size:0;background-color:#7B5FA8;">&nbsp;</td>
                </tr>
                <tr>
                  <td style="padding:36px 36px 32px;">
                    <p style="margin:0 0 14px;font-family:'DM Sans','Segoe UI',Helvetica,Arial,sans-serif;font-size:12px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:#9B7EC8;">You're on the list</p>
                    <h1 style="margin:0 0 18px;font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif;font-size:40px;line-height:1.05;font-weight:500;letter-spacing:-0.025em;color:#2A2238;">${copy.headline}</h1>
                    ${paragraph(copy.lead)}
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px;">
                      <tr>
                        <td style="background-color:#E8DDF5;border-radius:18px;padding:18px 20px;">
                          <p style="margin:0;font-family:'DM Sans','Segoe UI',Helvetica,Arial,sans-serif;font-size:16px;line-height:1.6;color:#2A2238;">${copy.promise}</p>
                        </td>
                      </tr>
                    </table>
                    ${paragraph(copy.body, "26px")}
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td align="center" bgcolor="#2A2238" style="border-radius:999px;background-color:#2A2238;">
                          <a href="${QUIZ_URL}" style="display:inline-block;padding:14px 28px;font-family:'DM Sans','Segoe UI',Helvetica,Arial,sans-serif;font-size:15px;font-weight:600;line-height:1;color:#FFFCF8;text-decoration:none;border-radius:999px;">${copy.buttonLabel}</a>
                        </td>
                      </tr>
                    </table>
                    <p style="margin:28px 0 0;font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif;font-size:22px;font-style:italic;font-weight:500;line-height:1.3;color:#2A2238;">With care,<br />The Meno-Kit team</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:22px 12px 0;">
              <p style="margin:0 0 6px;font-family:'DM Sans','Segoe UI',Helvetica,Arial,sans-serif;font-size:13px;line-height:1.5;color:#8B8396;">
                <a href="mailto:${FROM_EMAIL}" style="color:#7B5FA8;text-decoration:none;">${FROM_EMAIL}</a>
              </p>
              <p style="margin:0 0 6px;font-family:'DM Sans','Segoe UI',Helvetica,Arial,sans-serif;font-size:12px;line-height:1.5;color:#9A92AD;">You're receiving this because you joined the Meno-Kit waitlist.</p>
              <p style="margin:0 0 6px;font-family:'DM Sans','Segoe UI',Helvetica,Arial,sans-serif;font-size:12px;line-height:1.5;color:#9A92AD;">${LEGAL_NAME}<br />${LEGAL_ADDRESS}</p>
              <p style="margin:0;font-family:'DM Sans','Segoe UI',Helvetica,Arial,sans-serif;font-size:12px;line-height:1.5;color:#9A92AD;">
                <a href="mailto:${FROM_EMAIL}?subject=Unsubscribe%20from%20the%20Meno-Kit%20waitlist" style="color:#7B5FA8;text-decoration:underline;">Unsubscribe</a>
                &nbsp;·&nbsp;
                <a href="${SITE_URL}/privacy" style="color:#7B5FA8;text-decoration:underline;">Privacy Policy</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject: copy.subject, html };
}

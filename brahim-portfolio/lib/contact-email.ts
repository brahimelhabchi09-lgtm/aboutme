/**
 * Builds the designed "bottle washed ashore" email that the contact form sends
 * to Brahim. All styles are inline and table based so Gmail, Apple Mail and
 * Outlook show the same card. The drawing and the site link use absolute URLs.
 */

export type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

const COLORS = {
  abyss: "#04101d",
  ocean: "#071a2b",
  deep: "#0b2a41",
  gold: "#f2b632",
  foam: "#e8f6f7",
  parchment: "#f0e0bb",
  ink: "#2a1a0d",
  crimson: "#8f1d22",
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function buildContactEmail(input: ContactMessage, siteUrl: string) {
  const base = siteUrl.replace(/\/+$/, "");
  const name = oneLine(input.name);
  const email = oneLine(input.email);
  const message = input.message.replace(/\r\n/g, "\n").trim();

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message);
  const subject = oneLine(`A bottle washed ashore: message from ${name}`);
  const replySubject = encodeURIComponent(oneLine(`Re: Portfolio message from ${name}`));
  const mailto = `mailto:${encodeURIComponent(email)}?subject=${replySubject}`;
  const firstName = escapeHtml(name.split(/\s+/)[0] || "the sender");
  const preheader = escapeHtml(`${name} (${email}) wrote to you from the Grand Line Portfolio.`);

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:${COLORS.abyss};">
<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">${preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLORS.abyss}" style="background-color:${COLORS.abyss};background-image:radial-gradient(120% 80% at 50% 0%, #123049 0%, ${COLORS.abyss} 62%);">
  <tr>
    <td align="center" style="padding:28px 12px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:${COLORS.ocean};border:1px solid #163650;border-radius:18px;overflow:hidden;">
        <tr>
          <td height="5" bgcolor="${COLORS.gold}" style="height:5px;line-height:5px;font-size:5px;background-color:${COLORS.gold};background-image:linear-gradient(90deg,#8c5026 0%,${COLORS.gold} 50%,#8c5026 100%);">&nbsp;</td>
        </tr>
        <tr>
          <td style="padding:0;">
            <img src="${base}/email/bottle.jpg" width="600" alt="A glass bottle with a rolled letter floating on a golden sea at sunset, with a small ship on the horizon" style="display:block;width:100%;max-width:600px;height:auto;border:0;outline:none;text-decoration:none;font-family:Arial,sans-serif;color:${COLORS.gold};font-size:14px;background-color:${COLORS.deep};">
          </td>
        </tr>
        <tr>
          <td style="padding:30px 34px 8px 34px;font-family:Arial,Helvetica,sans-serif;">
            <p style="margin:0 0 12px 0;font-size:11px;line-height:1.3;font-weight:bold;letter-spacing:3px;text-transform:uppercase;color:${COLORS.gold};">Grand Line Portfolio &#183; Contact</p>
            <h1 style="margin:0 0 12px 0;font-family:Impact,'Arial Black','Arial Narrow Bold',Arial,sans-serif;font-size:36px;line-height:1.02;font-weight:900;letter-spacing:1px;text-transform:uppercase;color:${COLORS.foam};">A bottle <span style="color:${COLORS.gold};">washed ashore!</span></h1>
            <p style="margin:0 0 24px 0;font-size:15px;line-height:1.6;color:#b9cfdb;">A new message reached the Grand Line. Reply straight to ${firstName} with the button below, or read it on the parchment first.</p>
          </td>
        </tr>
        <tr>
          <td style="padding:0 34px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${COLORS.parchment}" style="background-color:${COLORS.parchment};border-radius:12px;border-left:5px solid ${COLORS.crimson};">
              <tr>
                <td style="padding:22px 24px 20px 24px;font-family:Georgia,'Times New Roman',Times,serif;color:${COLORS.ink};">
                  <p style="margin:0 0 4px 0;font-family:Arial,Helvetica,sans-serif;font-size:10px;line-height:1.3;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#7a5326;">From</p>
                  <p style="margin:0;font-size:21px;line-height:1.3;font-weight:bold;color:${COLORS.ink};">${safeName}</p>
                  <p style="margin:4px 0 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.4;"><a href="mailto:${safeEmail}" style="color:${COLORS.crimson};text-decoration:underline;">${safeEmail}</a></p>
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td style="padding:16px 0 14px 0;">
                        <div style="border-top:1px dashed rgba(42,26,13,0.4);height:1px;line-height:1px;font-size:1px;">&nbsp;</div>
                      </td>
                    </tr>
                  </table>
                  <p style="margin:0 0 4px 0;font-family:Arial,Helvetica,sans-serif;font-size:10px;line-height:1.3;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#7a5326;">Message</p>
                  <p style="margin:0;font-size:17px;line-height:1.62;color:${COLORS.ink};white-space:pre-wrap;word-break:break-word;">${safeMessage}</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td align="left" style="padding:24px 34px 6px 34px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td align="center" bgcolor="${COLORS.gold}" style="border-radius:999px;background-color:${COLORS.gold};">
                  <a href="${mailto}" style="display:inline-block;padding:14px 30px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:${COLORS.ink};text-decoration:none;border-radius:999px;">Reply to ${firstName}</a>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:14px 34px 30px 34px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#8fa9b8;">
            Sent from the <span style="color:${COLORS.gold};">Send a bottle</span> form on <a href="${base}/#contact" style="color:${COLORS.gold};text-decoration:underline;">brahimelhabchi.vercel.app</a>. Replying to this mail writes to ${safeEmail}.
          </td>
        </tr>
        <tr>
          <td bgcolor="#050f1b" style="padding:18px 34px;background-color:#050f1b;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.6;color:#6f8a9b;">
            Grand Line Portfolio &#183; Brahim El Habchi &#183; The journey to the Grand Line
          </td>
        </tr>
      </table>
      <p style="margin:14px 0 0 0;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.5;color:#5e7788;">You receive this mail because someone used the contact form on your portfolio.</p>
    </td>
  </tr>
</table>
</body>
</html>`;

  const text = [
    "A BOTTLE WASHED ASHORE!",
    "Grand Line Portfolio - Contact",
    "",
    `From: ${name} <${email}>`,
    "",
    "Message:",
    message,
    "",
    `Reply to ${name}: ${mailto}`,
    "",
    `Sent from the Send a bottle form on ${base}/#contact`,
  ].join("\n");

  return { subject, html, text };
}

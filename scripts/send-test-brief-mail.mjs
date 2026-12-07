import { readFileSync } from "fs";
import { resolve } from "path";
import nodemailer from "nodemailer";

function loadEnv(file) {
  try {
    const raw = readFileSync(file, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq < 0) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!(key in process.env)) process.env[key] = val;
    }
  } catch {
    /* optional */
  }
}

loadEnv(resolve(process.cwd(), ".env"));
loadEnv(resolve(process.cwd(), ".env.local"));

const host = process.env.SMTP_HOST;
const user = process.env.SMTP_USER;
const pass = process.env.SMTP_PASS;
const from = process.env.SMTP_FROM || "13th Pencil <hello@13thpencil.com>";
const studio =
  process.env.LEAD_NOTIFY_EMAIL || "prabu@13thpencil.com,hello@13thpencil.com";
const thankYouTo = process.argv[2] || "hello@13thpencil.com";

if (!host || !user || !pass) {
  console.error("SMTP is not configured (need SMTP_HOST, SMTP_USER, SMTP_PASS)");
  process.exit(1);
}

const mailer = nodemailer.createTransport({
  host,
  port: Number(process.env.SMTP_PORT || 465),
  secure: (process.env.SMTP_PORT || "465") === "465",
  auth: { user, pass },
});

const stamp = new Date().toISOString();
const reference = `13P-TEST-${Date.now().toString(36).toUpperCase()}`;

const studioInfo = await mailer.sendMail({
  from,
  to: studio,
  replyTo: thankYouTo,
  subject: `TEST brief ${reference} — form mail check`,
  text: [
    `This is a test of the Start a project form mail path.`,
    "",
    `Reference: ${reference}`,
    `Sent at: ${stamp}`,
    `Studio recipients: ${studio}`,
    `Thank-you recipient: ${thankYouTo}`,
    "",
    "If you received this, SMTP + LEAD_NOTIFY_EMAIL are working.",
  ].join("\n"),
});

const thanksInfo = await mailer.sendMail({
  from,
  to: thankYouTo,
  replyTo: "hello@13thpencil.com",
  subject: "TEST thank-you — We have your brief — 13th Pencil",
  text: [
    "Hello,",
    "",
    `This is a test thank-you email for brief ${reference}.`,
    "On a real submission, this goes to the person who filled the form.",
    "",
    "13th Pencil",
    "hello@13thpencil.com",
  ].join("\n"),
});

console.log(
  JSON.stringify(
    {
      ok: true,
      reference,
      studioTo: studio,
      thankYouTo,
      studioMessageId: studioInfo.messageId,
      thankYouMessageId: thanksInfo.messageId,
    },
    null,
    2,
  ),
);

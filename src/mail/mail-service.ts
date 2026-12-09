import nodemailer, { Mail, SMTPSentMessageInfo, SMTPTransportOptions } from "nodemailer";
import { MAIL_PASSWORD, MAIL_USER, MAIL_PORT, MAIL_HOST } from "../constants/env-names.js";

let transporter: Mail<SMTPSentMessageInfo, SMTPTransportOptions> | null = null;

export async function sendMail(to: string[], subject: string, content: string) {

  console.log(process.env[MAIL_PASSWORD]);

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env[MAIL_HOST],
      port: process.env[MAIL_PORT],
      secure: true,
      auth: {
        user: process.env[MAIL_USER],
        pass: process.env[MAIL_PASSWORD]
      }
    })
  }

  await transporter.sendMail({
    from: process.env[MAIL_USER],
    to,
    subject,
    text: content
  })
}
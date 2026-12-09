import nodemailer, { Mail, SMTPSentMessageInfo, SMTPTransportOptions } from "nodemailer";
import { GOOGLE_PASSWORD, GOOGLE_USER } from "../constants/env-names.js";

let transporter: Mail<SMTPSentMessageInfo, SMTPTransportOptions> | null = null;

export async function sendMail(to: string[], subject: string, content: string) {

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env[GOOGLE_USER],
        pass: process.env[GOOGLE_PASSWORD]
      }
    })
  }

  await transporter.sendMail({
    from: process.env[GOOGLE_USER],
    to,
    subject,
    text: content
  })
}
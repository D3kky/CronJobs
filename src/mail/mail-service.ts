import nodemailer from "nodemailer";
import { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_USER } from "../constants/env-names";

var transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAuth2",
    user: process.env[GOOGLE_USER],
    clientId: process.env[GOOGLE_CLIENT_ID],
    clientSecret: process.env[GOOGLE_CLIENT_SECRET]
  }
});

export async function sendMail(to: string[], subject: string, content: string) {
  await transporter.sendMail({
    from: process.env[GOOGLE_USER],
    to,
    subject,
    text: content
  })
}
import nodemailer from "nodemailer";
import { GOOGLE_PASSWORD, GOOGLE_USER } from "../constants/env-names.js";

var transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env[GOOGLE_USER],
    pass: process.env[GOOGLE_PASSWORD]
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
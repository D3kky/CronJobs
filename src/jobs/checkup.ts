import { DEV_RECEPIENT, HOST_URI } from "../constants/env-names.js";
import { sendMail } from "../mail/mail-service.js";

export async function checkupAndMailOnFail(): Promise<void> {
  var uri = process.env[HOST_URI];
  if (!uri) throw Error("Url must be provided: did you forget to include it in env");

  var res = await fetch(uri, { method: 'GET' });
  if (!res.ok) {
    console.error(`Checkup failed, return status ${res.status}`)
    return await sendMail([process.env[DEV_RECEPIENT] ?? ""], "Hancoffee api down", `Hancoffee api returned with status: ${ res.status }`);
  }

  console.log("Service up and running");
}
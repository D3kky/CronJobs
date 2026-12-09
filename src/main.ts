import dotenv from "dotenv";
dotenv.config();

console.log(process.env[MAIL_PASSWORD]);

import { Command } from "commander";
import { checkupAndMailOnFail } from "./jobs/checkup.js";
import { MAIL_PASSWORD } from "./constants/env-names.js";

const program = new Command();

program
  .command("checkup")
  .action(async () => {
    await checkupAndMailOnFail();
  });

program.parse();

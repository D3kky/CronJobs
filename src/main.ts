import dotenv from "dotenv";
dotenv.config();

import { Command } from "commander";
import { checkupAndMailOnFail } from "./jobs/checkup";

const program = new Command();

program
  .command("checkup")
  .action(async () => {
    await checkupAndMailOnFail();
  });

program.parse();

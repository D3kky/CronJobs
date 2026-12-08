import { Command } from "commander";
import dotenv from "dotenv";
import { checkupAndMailOnFail } from "./jobs/checkup";
dotenv.config();

const program = new Command();

program
  .command("checkup")
  .action(async () => {
    await checkupAndMailOnFail();
  });

program.parse();

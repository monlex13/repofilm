import { readFile } from "node:fs/promises";
import { publish } from "./release.js";

if (process.env.GITHUB_EVENT_NAME !== "release") throw new Error("Run on release: published");
if (process.env.GITHUB_SERVER_URL !== "https://github.com") throw new Error("Requires GitHub.com");
const event = JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH, "utf8"));
console.log(await publish(event, process.env.GITHUB_REPOSITORY, process.env.INPUT_TOKEN));

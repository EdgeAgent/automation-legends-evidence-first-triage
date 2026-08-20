import { readFile } from "node:fs/promises";
import { buildTriageBrief } from "../core.mjs";

const input = JSON.parse(await readFile(new URL("../examples/issue-notes.json", import.meta.url)));
console.log(JSON.stringify(buildTriageBrief(input), null, 2));

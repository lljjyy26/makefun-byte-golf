import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
if (lines.at(-1) === "") lines.pop();
const reversed = lines.map((line) => [...line].reverse().join(""));
reversed.push("");
writeFileSync("/output/" + name.slice(0, -3) + ".out", reversed.join("\n"));

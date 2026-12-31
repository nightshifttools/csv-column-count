import { readFileSync } from "node:fs";
const text = readFileSync(process.argv[2], "utf8");
const rows = text.split(/\r?\n/);
if (rows.length && rows[rows.length - 1] === "") rows.pop();
const counts: number[] = [];
for (const row of rows) {
  let fields = 1;
  let quoted = false;
  for (let i = 0; i < row.length; i++) {
    const c = row[i];
    if (c === '"') {
      if (quoted && row[i + 1] === '"') i++;
      else quoted = !quoted;
    } else if (c === "," && !quoted) fields++;
  }
  counts.push(fields);
}
const result = counts.join("\n");
if (result) process.stdout.write(result + "\n");

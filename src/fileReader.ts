import * as fs from "fs";
import * as readline from "readline";

export function readLines(
  filePath: string,
  startLine: number,
  endLine: number
): Promise<string> {
  return new Promise((resolve, reject) => {
    const lines: string[] = [];
    let currentLine = 0;

    const stream = fs.createReadStream(filePath, { encoding: "utf-8" });
    const rl = readline.createInterface({
      input: stream,
      crlfDelay: Infinity,
    });

    rl.on("line", (line) => {
      currentLine++;

      if (currentLine >= startLine && currentLine <= endLine) {
        lines.push(line);
      }

      if (currentLine > endLine) {
        rl.close();
        stream.destroy();
      }
    });

    rl.on("close", () => {
      resolve(lines.join("\n"));
    });

    rl.on("error", (err) => {
      reject(err);
    });

    stream.on("error", (err) => {
      reject(err);
    });
  });
}

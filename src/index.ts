import fs from "node:fs";
import { solvePuzzle } from "./solver.js";

const filePath: string | undefined = process.argv[2];

if (!filePath) {
  console.error("File path not provided");
  process.exit(1);
}

const readFile = (targetPath: string) => {
  try {
    if (!fs.statSync(targetPath).isFile()) {
      console.error("Argument must be a file");
      process.exit(1);
    }

    const content = fs.readFileSync(targetPath, "utf-8");

    return content
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  } catch (error) {
    console.error("Cannot read file.", error);
    process.exit(1);
  }
};

const fragments: string[] = readFile(filePath);

try {
  const result = solvePuzzle(fragments);
  console.log(result);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}

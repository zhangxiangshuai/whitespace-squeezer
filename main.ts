// Whitespace squeezer: collapse every run of spaces/tabs to a single
// space and trim leading/trailing spaces/tabs on each line, keeping
// blank lines (and the final newline, if any) intact.
//
// I/O: if /input/*.in files exist, each is squeezed into
// /output/<name>.out. Otherwise argv[2] is read as a file when it
// names an existing file (or taken as literal input text), falling
// back to stdin; the result goes to stdout.
import * as fs from "fs";
import * as path from "path";

function squeeze(text: string): string {
  return text
    .replace(/^\uFEFF/, "") // drop a UTF-8 BOM so it can't survive trimming
    .split("\n")
    .map((line: string) =>
      line
        .replace(/\r$/, "")
        .replace(/[ \t]+/g, " ")
        .replace(/^ +| +$/g, ""),
    )
    .join("\n");
}

function main(): void {
  let inputs: string[] = [];
  try {
    inputs = fs
      .readdirSync("/input")
      .filter((name: string) => name.endsWith(".in"))
      .sort();
  } catch {
    inputs = [];
  }

  if (inputs.length > 0) {
    fs.mkdirSync("/output", { recursive: true });
    for (const name of inputs) {
      const text: string = fs.readFileSync(path.join("/input", name), "utf8");
      const outName: string = name.replace(/\.in$/, ".out");
      fs.writeFileSync(path.join("/output", outName), squeeze(text));
    }
    return;
  }

  const arg: string | undefined = process.argv[2];
  let text: string;
  if (arg !== undefined && fs.existsSync(arg)) {
    text = fs.readFileSync(arg, "utf8");
  } else if (arg !== undefined) {
    text = arg;
  } else {
    text = fs.readFileSync(0, "utf8");
  }
  process.stdout.write(squeeze(text));
}

main();

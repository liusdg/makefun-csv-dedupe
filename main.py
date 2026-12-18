#!/usr/bin/env python3
"""Entry: CSV Dedupe Sprint.

Writes one short text - a complete Node.js 22 main.mjs - to /output/entry.txt.
"""
import os

SOLUTION = """import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = '/input';
const name = readdirSync(dir).find((f) => !f.startsWith('.'));
const lines = readFileSync(join(dir, name), 'utf8').split('\\n');
if (lines.length && lines[lines.length - 1] === '') lines.pop();
const seen = new Set();
const out = [lines[0]];
for (let i = 1; i < lines.length; i++) {
  if (seen.has(lines[i])) continue;
  seen.add(lines[i]);
  out.push(lines[i]);
}
writeFileSync(join('/output', name.replace(/\\.in$/, '.out')), out.join('\\n') + '\\n');
"""

OUTPUT_FILE = "entry.txt"


def solution_text():
    """The short Node dedupe program the judge compares."""
    return SOLUTION.strip() + "\n"


def text_length():
    return len(solution_text())


def main():
    out = os.environ.get("OUTPUT_DIR", "/output")
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, OUTPUT_FILE), "w", encoding="utf-8") as fh:
        fh.write(solution_text())


if __name__ == "__main__":
    main()

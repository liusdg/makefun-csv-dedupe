#!/usr/bin/env node
// Entry: Fastest CSV Dedupe Sprint in Node.
// Header once unchanged, exact duplicate data rows removed, first kept.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const VERSION = '1.1.0';

function dropTrailingEmptyLine(lines) {
  if (lines.length && lines[lines.length - 1] === '') lines.pop();
  return lines;
}

function dedupe(text) {
  const lines = dropTrailingEmptyLine(text.split('\n'));
  if (!lines.length) return '';
  const seen = new Set();
  const out = [lines[0]];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (seen.has(line)) continue;
    seen.add(line);
    out.push(line);
  }
  return out.join('\n') + '\n';
}

function readInput() {
  const dir = '/input';
  if (existsSync(dir)) {
    const files = readdirSync(dir).filter((f) => !f.startsWith('.'));
    if (files.length) return { text: readFileSync(join(dir, files[0]), 'utf8'), name: files[0] };
  }
  return { text: readFileSync(0, 'utf8'), name: null };
}

function writeOutput(text, name) {
  if (!name) { process.stdout.write(text); return; }
  mkdirSync('/output', { recursive: true });
  writeFileSync(join('/output', name.replace(/\.in$/, '.out')), text);
}

const input = readInput();
writeOutput(dedupe(input.text), input.name);

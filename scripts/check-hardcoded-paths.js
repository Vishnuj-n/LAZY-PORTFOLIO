#!/usr/bin/env node
/**
 * Check for hardcoded machine/absolute system file paths across the repository.
 * Detects: file:// URLs, C:\ or C:/ drive letters, /Users/username/, /home/username/ path-ignore
 */

import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, relative, extname } from 'node:path';
import { pathToFileURL } from 'node:url';

// Directories and files to ignore completely
const DEFAULT_IGNORES = [
  'node_modules',
  'dist',
  '.git',
  '.agents',
  'package-lock.json',
  'test-results',
  'coverage',
];

// File extensions to scan
const SCAN_EXTENSIONS = ['.md', '.js', '.vue', '.json', '.yml', '.yaml', '.html'];

// Patterns indicating a hardcoded machine path
const PATH_PATTERNS = [
  { name: 'file:// URL', regex: /file:\/\/\/[^\s"'`<>)]+/gi },
  { name: 'Windows Absolute Path (Drive letter)', regex: /\b[a-zA-Z]:[/\\](?:[^\s"'`<>)]+)/gi },
  { name: 'POSIX User Home Path', regex: /\/(?:Users|home)\/[a-zA-Z0-9_-]+\/(?:[^\s"'`<>)]+)/gi },
];

async function getFilesToScan(dirOrFile) {
  const absolutePath = resolve(dirOrFile);
  const info = await stat(absolutePath).catch(() => null);
  if (!info) return [];

  if (info.isFile()) {
    return SCAN_EXTENSIONS.includes(extname(absolutePath)) ? [absolutePath] : [];
  }

  if (info.isDirectory()) {
    const entries = await readdir(absolutePath, { withFileTypes: true });
    const files = await Promise.all(
      entries.map(async (entry) => {
        if (DEFAULT_IGNORES.includes(entry.name)) return [];
        const fullPath = resolve(absolutePath, entry.name);
        if (entry.isDirectory()) {
          return getFilesToScan(fullPath);
        }
        return SCAN_EXTENSIONS.includes(extname(fullPath)) ? [fullPath] : [];
      })
    );
    return files.flat();
  }

  return [];
}

export async function checkHardcodedPaths({
  targets = ['.', 'src', 'docs', 'scripts', 'README.md', 'ARCHITECTURE.md'],
} = {}) {
  const fileSet = new Set();
  for (const target of targets) {
    const files = await getFilesToScan(target);
    files.forEach((f) => fileSet.add(f));
  }

  const results = [];

  for (const filePath of fileSet) {
    const relativePath = relative(process.cwd(), filePath).replace(/\\/g, '/');
    const content = await readFile(filePath, 'utf8');
    const lines = content.split(/\r?\n/);

    lines.forEach((line, index) => {
      // Allow disabling check on a line with ignore comments
      if (line.includes('path-ignore') || line.includes('path-check-disable')) return;

      for (const pattern of PATH_PATTERNS) {
        // Reset regex state
        pattern.regex.lastIndex = 0;
        let match;
        while ((match = pattern.regex.exec(line)) !== null) {
          results.push({
            type: pattern.name,
            matchedText: match[0],
            file: relativePath,
            line: index + 1,
            content: line.trim(),
          });
        }
      }
    });
  }

  return results;
}

export async function main() {
  const args = process.argv.slice(2);
  const targets = args.length > 0 ? args : ['src', 'docs', 'scripts', 'README.md', 'ARCHITECTURE.md'];

  console.log('🔍 Scanning repository for hardcoded machine/absolute file paths...\n');

  const matches = await checkHardcodedPaths({ targets });

  if (matches.length === 0) {
    console.log('\x1b[32m✔ No hardcoded machine paths found in repository files!\x1b[0m\n');
    return 0;
  }

  console.log(`\x1b[31m❌ Found ${matches.length} hardcoded path instance(s):\x1b[0m\n`);

  const grouped = matches.reduce((acc, match) => {
    acc[match.file] = acc[match.file] || [];
    acc[match.file].push(match);
    return acc;
  }, {});

  for (const [file, items] of Object.entries(grouped)) {
    console.log(`\x1b[36m📁 ${file}\x1b[0m`);
    items.forEach((item) => {
      console.log(`  Line ${item.line} [\x1b[33m${item.type}\x1b[0m]:`);
      console.log(`    Matched: \x1b[31m"${item.matchedText}"\x1b[0m`);
      console.log(`    Snippet: \x1b[90m${item.content}\x1b[0m\n`);
    });
  }

  return 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const code = await main();
    process.exitCode = code;
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  }
}

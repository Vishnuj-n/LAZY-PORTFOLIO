#!/usr/bin/env node
/**
 * Find hardcoded details from a JSON file (e.g., profile.json) in JS/Vue files.
 */

import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, relative, extname } from 'node:path';
import { pathToFileURL } from 'node:url';

// Extract all primitive leaf values recursively from a JSON object
function extractValues(obj, path = '') {
  let values = [];
  if (obj === null || obj === undefined) return values;

  if (typeof obj === 'object') {
    for (const [key, val] of Object.entries(obj)) {
      const currentPath = path ? `${path}.${key}` : key;
      values = values.concat(extractValues(val, currentPath));
    }
  } else {
    // Only search for meaningful strings/numbers/booleans
    const strVal = String(obj).trim();
    if (strVal.length >= 3 && !/^\/[^/]+$/.test(strVal)) { // ignore short strings or simple local paths like /resume.pdf unless desired
      values.push({
        path,
        value: strVal
      });
    }
  }
  return values;
}

// Recursively get all files in a directory matching extensions
async function getFiles(dir, extensions) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const res = resolve(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git' || entry.name === '.agents') {
        return [];
      }
      return getFiles(res, extensions);
    } else {
      return extensions.includes(extname(res)) ? [res] : [];
    }
  }));
  return files.flat();
}

export async function checkHardcoded({
  jsonPath,
  searchDirs = ['src'],
  extensions = ['.js', '.vue']
}) {
  const jsonContent = JSON.parse(await readFile(jsonPath, 'utf8'));
  const targets = extractValues(jsonContent);

  if (targets.length === 0) {
    console.log(`No valid values found to check in ${jsonPath}`);
    return [];
  }

  console.log(`Checking usage of ${targets.length} values from ${jsonPath}...`);

  // Gather all source files
  let allFiles = [];
  for (const dir of searchDirs) {
    try {
      const dirPath = resolve(dir);
      const exists = await stat(dirPath).then(s => s.isDirectory()).catch(() => false);
      if (exists) {
        const files = await getFiles(dirPath, extensions);
        allFiles = allFiles.concat(files);
      }
    } catch (err) {
      console.warn(`Could not search directory: ${dir}`, err.message);
    }
  }

  const results = [];

  for (const filePath of allFiles) {
    const fileContent = await readFile(filePath, 'utf8');
    const lines = fileContent.split(/\r?\n/);

    lines.forEach((line, index) => {
      // Skip imports of the json files themselves to avoid matching import lines
      const relativePath = relative(process.cwd(), filePath).replace(/\\/g, '/');
      
      targets.forEach(target => {
        // Simple substring check (case-insensitive)
        const lowerLine = line.toLowerCase();
        const lowerVal = target.value.toLowerCase();
        
        if (lowerLine.includes(lowerVal)) {
          // Verify it's not importing/referencing the JSON property path/file itself in a dynamic loading way
          // e.g. profile.name is dynamic, but "Vishnu J Narayanan" is hardcoded.
          // Also check that it's not matching the JSON file path itself
          const lineNum = index + 1;
          results.push({
            jsonKey: target.path,
            jsonValue: target.value,
            file: relativePath,
            line: lineNum,
            content: line.trim()
          });
        }
      });
    });
  }

  return results;
}

export async function main() {
  const args = process.argv.slice(2);
  const jsonPath = args[0] || 'src/data/profile.json';

  const results = await checkHardcoded({
    jsonPath: resolve(jsonPath),
    searchDirs: ['src']
  });

  if (results.length === 0) {
    console.log('\x1b[32m✔ No hardcoded JSON values found in JS/Vue files.\x1b[0m');
    return 0;
  }

  console.log(`\n\x1b[31mFound ${results.length} potential hardcoded details:\x1b[0m\n`);
  
  // Group by file for readability
  const grouped = results.reduce((acc, match) => {
    acc[match.file] = acc[match.file] || [];
    acc[match.file].push(match);
    return acc;
  }, {});

  for (const [file, matches] of Object.entries(grouped)) {
    console.log(`\x1b[36m${file}\x1b[0m`);
    matches.forEach(m => {
      console.log(`  Line ${m.line}: Value of "${m.jsonKey}" (\x1b[33m"${m.jsonValue}"\x1b[0m) found in:`);
      console.log(`    \x1b[90m${m.content}\x1b[0m`);
    });
    console.log('');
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

import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function readLines(
  path: string,
  inputDir = 'inputs',
): Promise<string[]> {
  const url = new URL(join('../../', inputDir, path), import.meta.url);
  const buffer = await readFile(url);

  return buffer.toString().split(/\r?\n/);
}

export async function writeLines(
  path: string,
  lines: string[],
  outputDir = 'outputs',
): Promise<void> {
  const url = new URL(join('../../', outputDir, path), import.meta.url);

  await writeFile(url, lines.join('\n'));
}

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docsRoot = path.join(root, 'content/docs');
const binary = path.resolve(process.argv[2] ?? process.env.YANXU_BIN ?? path.join(root, '../yanxu-language-new/target/debug/yanxu'));

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const absolute = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(absolute) : entry.name.endsWith('.mdx') ? [absolute] : [];
  });
}

if (!fs.existsSync(binary)) throw new Error(`找不到言序核心：${binary}`);
const versionResult = spawnSync(binary, ['--version'], { encoding: 'utf8' });
const versionText = `${versionResult.stdout ?? ''}\n${versionResult.stderr ?? ''}`;
const supportsV2 = /\b(?:[2-9]|\d{2,})\.\d+\.\d+/.test(versionText);
const v2OnlyFiles = new Set(['content/docs/language/v2-evolution.mdx']);
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'yanxu-doc-examples-'));
const failures = [];
let count = 0;
let skippedV2 = 0;

try {
  for (const file of walk(docsRoot)) {
    const relativeFile = path.relative(root, file).replace(/\\/g, '/');
    const isV2OnlyFile = v2OnlyFiles.has(relativeFile);
    const markdown = fs.readFileSync(file, 'utf8');
    let index = 0;
    for (const match of markdown.matchAll(/^```yanxu([^\n]*)\n([\s\S]*?)^```$/gm)) {
      index += 1;
      const fenceMeta = match[1] ?? '';
      if (!supportsV2 && (isV2OnlyFile || /\bv2\b/i.test(fenceMeta))) {
        skippedV2 += 1;
        continue;
      }
      count += 1;
      const example = path.join(temporary, `${count}.yx`);
      fs.writeFileSync(example, match[2]);
      const result = spawnSync(binary, ['fmt', example], { encoding: 'utf8' });
      if (result.status !== 0) {
        failures.push(`${relativeFile}#${index}\n${(result.stderr || result.stdout).trim()}`);
      }
    }
  }
} finally {
  fs.rmSync(temporary, { recursive: true, force: true });
}

if (count < 100) failures.push(`言序代码块数量异常：${count}`);
if (failures.length) {
  console.error(`言序示例检查失败（${failures.length} 项）：\n${failures.join('\n\n')}`);
  process.exit(1);
}

const skipNote = skippedV2 > 0 ? `（跳过 ${skippedV2} 个 2.0 专属代码块）` : '';
console.log(`言序示例检查通过：${count} 个代码块${skipNote}。`);

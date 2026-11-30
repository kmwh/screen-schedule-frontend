#!/usr/bin/env node
/**
 * Deterministic repository & AI-agent customization health checker.
 * Validates:
 *   1. AGENTS.md and CLAUDE.md presence & size budget
 *   2. .agents/skills/<name>/SKILL.md frontmatter, naming, and relative links
 *   3. Feature-isolation import boundaries in src/
 *   4. Component granularity (soft warning for .jsx files > 450 lines)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const REPO_ROOT = path.resolve(path.dirname(__filename), '../../../..');

const errors = [];
const warnings = [];

function checkRootInstructions() {
  const agentsPath = path.join(REPO_ROOT, 'AGENTS.md');
  if (!fs.existsSync(agentsPath)) {
    errors.push('Missing root AGENTS.md');
  } else {
    const bytes = fs.statSync(agentsPath).size;
    if (bytes > 24000) {
      errors.push(`AGENTS.md exceeds 24 KB Antigravity per-file limit (${bytes} bytes)`);
    }
    const lines = fs.readFileSync(agentsPath, 'utf8').split(/\r?\n/).length;
    if (lines > 200) {
      warnings.push(`AGENTS.md is ${lines} lines; keep root instructions concise (<200 lines).`);
    }
  }

  const claudePath = path.join(REPO_ROOT, 'CLAUDE.md');
  if (!fs.existsSync(claudePath)) {
    warnings.push('Missing root CLAUDE.md forwarding stub for Claude Code compatibility.');
  } else {
    const content = fs.readFileSync(claudePath, 'utf8');
    if (!content.includes('AGENTS.md')) {
      errors.push('CLAUDE.md must reference AGENTS.md as the single source of truth.');
    }
  }
}

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;

  const lines = match[1].split(/\r?\n/);
  const fields = {};
  let activeKey = null;
  let blockLines = [];

  const flushBlock = () => {
    if (activeKey) {
      fields[activeKey] = blockLines.join(' ').trim();
      activeKey = null;
      blockLines = [];
    }
  };

  for (const line of lines) {
    const keyMatch = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (keyMatch && !line.startsWith(' ') && !line.startsWith('\t')) {
      flushBlock();
      const key = keyMatch[1];
      const val = keyMatch[2].trim();
      if (val === '>' || val === '>-' || val === '|' || val === '|-') {
        activeKey = key;
        blockLines = [];
      } else {
        fields[key] = val.replace(/^["']|["']$/g, '');
      }
    } else if (activeKey) {
      const trimmed = line.trim();
      if (trimmed) blockLines.push(trimmed);
    }
  }
  flushBlock();

  return {
    name: fields.name || '',
    description: fields.description || '',
  };
}

function checkSkills() {
  const skillsDir = path.join(REPO_ROOT, '.agents', 'skills');
  if (!fs.existsSync(skillsDir)) {
    errors.push('Missing .agents/skills/ directory');
    return;
  }

  const entries = fs.readdirSync(skillsDir, { withFileTypes: true }).filter((e) => e.isDirectory());
  if (entries.length === 0) {
    errors.push('No skills found under .agents/skills/');
    return;
  }

  const nameRegex = /^[a-z0-9]+(-[a-z0-9]+)*$/;

  for (const entry of entries) {
    const skillDir = path.join(skillsDir, entry.name);
    const skillFile = path.join(skillDir, 'SKILL.md');
    if (!fs.existsSync(skillFile)) {
      errors.push(`Skill directory ".agents/skills/${entry.name}" is missing SKILL.md`);
      continue;
    }

    const content = fs.readFileSync(skillFile, 'utf8');
    const fm = parseFrontmatter(content);
    if (!fm) {
      errors.push(`.agents/skills/${entry.name}/SKILL.md is missing valid YAML frontmatter`);
      continue;
    }

    if (fm.name !== entry.name) {
      errors.push(
        `Skill frontmatter name "${fm.name}" does not match folder name "${entry.name}"`
      );
    }
    if (!nameRegex.test(fm.name) || fm.name.length > 64) {
      errors.push(`Skill name "${fm.name}" violates agentskills.io naming rules`);
    }
    if (!fm.description || fm.description.length < 20) {
      errors.push(`Skill "${entry.name}" has an empty or too-short description`);
    }
    if (fm.description.length > 1024) {
      errors.push(`Skill "${entry.name}" description exceeds 1024 characters`);
    }

    const linkMatches = content.matchAll(/\]\((\.\/[^)#\s]+)\)/g);
    for (const m of linkMatches) {
      const targetPath = path.resolve(skillDir, m[1]);
      if (!fs.existsSync(targetPath)) {
        errors.push(`Broken relative link "${m[1]}" in .agents/skills/${entry.name}/SKILL.md`);
      }
    }
  }
}

function walkFiles(dir, result = []) {
  if (!fs.existsSync(dir)) return result;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, result);
    } else if (/\.(js|jsx|ts|tsx)$/.test(entry.name)) {
      result.push(full);
    }
  }
  return result;
}

function checkArchitectureBoundaries() {
  const srcDir = path.join(REPO_ROOT, 'src');
  const files = walkFiles(srcDir);

  for (const file of files) {
    const rel = path.relative(REPO_ROOT, file).replace(/\\/g, '/');
    const content = fs.readFileSync(file, 'utf8');
    const lineCount = content.split(/\r?\n/).length;

    if (rel.endsWith('.jsx') && lineCount > 450) {
      warnings.push(`${rel} has ${lineCount} lines (consider splitting components >450 lines).`);
    }

    const featureMatch = rel.match(/^src\/features\/([^/]+)\//);
    const ownFeature = featureMatch ? featureMatch[1] : null;

    const importMatches = content.matchAll(/from\s+['"]@\/features\/([^/'"]+)\/([^'"]+)['"]/g);
    for (const m of importMatches) {
      const targetFeature = m[1];
      if (targetFeature !== ownFeature) {
        errors.push(
          `Feature boundary violation in ${rel}: deep import "@/features/${targetFeature}/${m[2]}" (import from "@/features/${targetFeature}" instead)`
        );
      }
    }
  }
}

checkRootInstructions();
checkSkills();
checkArchitectureBoundaries();

if (warnings.length > 0) {
  console.log('Warnings:');
  for (const w of warnings) console.log(`  - ${w}`);
}

if (errors.length > 0) {
  console.error('Repository health check FAILED:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log('Repository & AI-agent health check PASSED.');

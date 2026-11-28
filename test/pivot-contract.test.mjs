import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

function readRepoFile(relPath) {
  return fs.readFileSync(path.join(REPO_ROOT, relPath), 'utf8');
}

describe('Official Pivot Contract', () => {
  test('core pivot documentation and ADR-009 exist', () => {
    const requiredFiles = [
      'README.md',
      'ROADMAP.md',
      'package.json',
      'docs/PRINCIPLES.md',
      'docs/compatibility.md',
      'docs/adr/ADR-008-antigravity-skills-architecture.md',
      'docs/adr/ADR-009-understanding-layer-pivot.md',
      'skills/scaffold/SKILL.md',
      'skills/scaffold/assets/rules/scaffold-guardrails.md',
      '.agents/rules/scaffold-guardrails.md',
    ];

    for (const relPath of requiredFiles) {
      assert.ok(fs.existsSync(path.join(REPO_ROOT, relPath)), `${relPath} must exist`);
    }

    const adr008 = readRepoFile('docs/adr/ADR-008-antigravity-skills-architecture.md');
    assert.match(adr008, /Superseded by \[ADR-009\]/);

    const adr009 = readRepoFile('docs/adr/ADR-009-understanding-layer-pivot.md');
    assert.match(adr009, /Status\*\*:\s*Accepted/);
    assert.match(adr009, /understanding layer/i);
  });

  test('five non-negotiable principles and Principle #1 focus are documented consistently', () => {
    const principlePhrases = [
      /Offload the Typing, Never the Accountability/,
      /Surface Missing Intent Before Velocity Hides It/,
      /Keep the Wiring Visible at Human Scale/,
      /Teach the Inverted Pyramid Through Real Collisions, Never Jargon/,
      /Pass the "2x Smarter Model" Test Without Killing Momentum/,
    ];

    for (const docPath of ['README.md', 'ROADMAP.md', 'docs/PRINCIPLES.md', 'skills/scaffold/SKILL.md']) {
      const content = readRepoFile(docPath);
      if (docPath !== 'ROADMAP.md') {
        assert.match(content, /understanding layer/i, `${docPath} must define the understanding layer mission`);
      }
      for (const pattern of principlePhrases) {
        assert.match(content, pattern, `${docPath} must include ${pattern}`);
      }
    }

    const principlesDoc = readRepoFile('docs/PRINCIPLES.md');
    assert.match(principlesDoc, /starting with \*\*Principle #1\*\*/);
    assert.match(principlesDoc, /arXiv:2603\.22106/);
    assert.match(principlesDoc, /arXiv:2601\.20245/);
    assert.match(principlesDoc, /arXiv:2607\.29516/);
  });

  test('retired hand-coding drill and pre-made track artifacts are removed', () => {
    const retiredPaths = [
      'tracks',
      'skills/scaffold/assets/tracks',
      'skills/scaffold/assets/PROGRESS.template.md',
      'skills/scaffold/scripts/init-scaffold.mjs',
      'skills/scaffold/scripts/verify-gate.mjs',
      'skills/scaffold/references/socratic-rubric.md',
      'skills/scaffold/references/tradeoff-prompts.md',
    ];

    for (const relPath of retiredPaths) {
      assert.equal(
        fs.existsSync(path.join(REPO_ROOT, relPath)),
        false,
        `${relPath} should be removed after the pivot`
      );
    }
  });

  test('skill and guardrails do not enforce TODO(scaffold) or Hardcore zero-AI-code rules', () => {
    const skill = readRepoFile('skills/scaffold/SKILL.md');
    const rule = readRepoFile('.agents/rules/scaffold-guardrails.md');
    const assetRule = readRepoFile('skills/scaffold/assets/rules/scaffold-guardrails.md');

    assert.equal(rule, assetRule, 'workspace rule and packaged asset rule must stay in sync');
    assert.doesNotMatch(skill, /Hardcore Mode|Mentor Mode|TODO\(scaffold\)|init-scaffold\.mjs|verify-gate\.mjs/);
    assert.doesNotMatch(rule, /Hardcore Mode|Mentor Mode|writes ZERO source code files|must write every line of logic inside `TODO\(scaffold\)`/i);
    assert.match(rule, /Offload the Typing, Never the Accountability/);
  });

  test('active symlinks resolve cleanly and package.json has no broken script targets', () => {
    for (const linkPath of ['.agents/skills/scaffold', 'rules']) {
      const fullPath = path.join(REPO_ROOT, linkPath);
      assert.ok(fs.existsSync(fullPath), `${linkPath} symlink target must resolve`);
    }

    const pkg = JSON.parse(readRepoFile('package.json'));
    assert.equal(pkg.main, undefined);
    assert.equal(pkg.bin, undefined);
    assert.equal(pkg.scripts.init, undefined);
    assert.equal(pkg.scripts.verify, undefined);
    assert.ok(pkg.scripts.check);
    assert.ok(pkg.scripts.test);
  });
});

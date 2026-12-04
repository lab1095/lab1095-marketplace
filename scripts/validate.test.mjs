import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { validate } from './validate.mjs';

function fixture(run) {
  const root = mkdtempSync(join(process.cwd(), '.validator-test-'));
  const put = (path, value) => writeFileSync(join(root, path), value);
  const putJson = (path, value) => put(path, JSON.stringify(value));
  try {
    for (const dir of ['.claude-plugin', '.agents/plugins', 'plugins/demo/.claude-plugin', 'plugins/demo/skills/demo']) {
      mkdirSync(join(root, dir), { recursive: true });
    }
    for (const path of ['.claude-plugin/marketplace.json', '.agents/plugins/marketplace.json']) {
      putJson(path, { plugins: [] });
    }
    putJson('plugins/demo/plugin.json', {
      $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
      name: 'demo', version: '1.0.0',
    });
    putJson('plugins/demo/.claude-plugin/plugin.json', { name: 'demo', version: '1.0.0' });
    for (const file of ['README.md', 'CHANGELOG.md', 'skills/demo/SKILL.md']) {
      put(`plugins/demo/${file}`, 'English');
    }
    run({ root, put, putJson });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test('accepts a clean English repository', () => fixture(({ root }) => {
  assert.deepEqual(validate(root), []);
}));

test('detects mismatched manifests, language, and oversized companions', () => fixture(({ root, put, putJson }) => {
  putJson('plugins/demo/.claude-plugin/plugin.json', { name: 'demo', version: '2.0.0' });
  put('plugins/demo/skills/demo/SKILL.md', '\u00e7' + 'x'.repeat(100001));
  const errors = validate(root).join('\n');
  assert.match(errors, /version mismatch/);
  assert.match(errors, /100000 bytes/);
  assert.match(errors, /Portuguese text/);
}));

test('detects MCP server name and URL differences', () => fixture(({ root, putJson }) => {
  putJson('plugins/demo/mcp.json', {
    $schema: 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json',
    mcpServers: { first: { type: 'streamable-http', url: 'https://example.org/one' } },
  });
  putJson('plugins/demo/.mcp.json', { mcpServers: { second: { type: 'http', url: 'https://example.org/one' } } });
  assert.match(validate(root).join('\n'), /MCP server names differ/);
  putJson('plugins/demo/.mcp.json', { mcpServers: { first: { type: 'http', url: 'https://example.org/two' } } });
  assert.match(validate(root).join('\n'), /MCP URL differs: first/);
}));

test('detects marketplace version mismatch', () => fixture(({ root, putJson }) => {
  putJson('.agents/plugins/marketplace.json', { plugins: [{ name: 'demo', version: '2.0.0' }] });
  assert.match(validate(root).join('\n'), /marketplace version mismatch/);
}));

test('detects unknown marketplace plugin', () => fixture(({ root, putJson }) => {
  putJson('.claude-plugin/marketplace.json', { plugins: [{ name: 'missing', version: '1.0.0' }] });
  assert.match(validate(root).join('\n'), /unknown marketplace plugin: missing/);
}));

test('detects references to removed font files', () => fixture(({ root, put }) => {
  put('plugins/demo/README.md', 'AvenirNextLTPro' + '-Regular' + '.otf');
  assert.match(validate(root).join('\n'), /reference to removed font file/);
}));

test('allows accented LAB1095 proper nouns but not other accents', () => fixture(({ root, put }) => {
  put('plugins/demo/README.md', 'Projects: Laiki, S\u00f3lida.');
  assert.deepEqual(validate(root), []);
  put('plugins/demo/README.md', 'Projects: S\u00f3lida, a\u00e7\u00e3o.');
  assert.match(validate(root).join('\n'), /Portuguese text/);
}));

test('rejects non-text skill companions', () => fixture(({ root, put }) => {
  put('plugins/demo/skills/demo/image.png', Buffer.from([0, 1, 2]));
  assert.match(validate(root).join('\n'), /skill companion must be a text file/);
}));

test('rejects more than 40 companions', () => fixture(({ root, put }) => {
  for (let i = 0; i < 41; i++) put(`plugins/demo/skills/demo/file-${i}.md`, 'English');
  assert.match(validate(root).join('\n'), /more than 40 skill companions/);
}));

test('rejects more than 400000 companion bytes', () => fixture(({ root, put }) => {
  // Each file stays within the individual limit.
  for (let i = 0; i < 4; i++) put(`plugins/demo/skills/demo/file-${i}.md`, 'x'.repeat(100000));
  assert.deepEqual(validate(root), []);
  put('plugins/demo/skills/demo/file-4.md', 'x');
  const errors = validate(root).join('\n');
  assert.match(errors, /skill companions exceed 400000 bytes/);
  assert.doesNotMatch(errors, /file exceeds 100000 bytes/);
}));

test('the current marketplace passes validation', () => {
  assert.deepEqual(validate(process.cwd()), []);
});

test('counts agent and command files in plugin-wide limits', () => fixture(({ root, put }) => {
  mkdirSync(join(root, 'plugins/demo/agents'));
  mkdirSync(join(root, 'plugins/demo/commands'));
  for (let i = 0; i < 100; i++) put(`plugins/demo/agents/agent-${i}.md`, 'English');
  for (let i = 0; i < 98; i++) put(`plugins/demo/commands/command-${i}.md`, 'English');
  assert.deepEqual(validate(root), []);
  put('plugins/demo/.mcp.json', '{}');
  assert.match(validate(root).join('\n'), /more than 200 fetched files/);
}));

test('rejects more than 4000000 fetched bytes', () => fixture(({ root, put }) => {
  mkdirSync(join(root, 'plugins/demo/agents'));
  for (let i = 0; i < 40; i++) put(`plugins/demo/agents/agent-${i}.md`, 'x'.repeat(100000));
  const errors = validate(root).join('\n');
  assert.match(errors, /fetched files exceed 4000000 bytes/);
  assert.doesNotMatch(errors, /file exceeds 100000 bytes/);
}));

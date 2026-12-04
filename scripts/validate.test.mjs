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

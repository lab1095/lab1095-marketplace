import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { validate } from './validate.mjs';

test('detects mismatched manifests, language, and oversized companions', () => {
  const root = mkdtempSync(join(process.cwd(), '.validator-test-'));
  try {
    for (const d of ['.claude-plugin','.agents/plugins','plugins/demo/.claude-plugin','plugins/demo/skills/demo']) mkdirSync(join(root,d),{recursive:true});
    const put = (p, content) => writeFileSync(join(root,p), content);
    for (const p of ['.claude-plugin/marketplace.json','.agents/plugins/marketplace.json']) put(p, JSON.stringify({plugins:[]}));
    put('plugins/demo/plugin.json',JSON.stringify({$schema:'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',name:'demo',version:'1.0.0'}));
    put('plugins/demo/.claude-plugin/plugin.json',JSON.stringify({name:'demo',version:'1.0.0'}));
    for (const p of ['README.md','CHANGELOG.md','skills/demo/SKILL.md']) put(`plugins/demo/${p}`,'English');
    assert.deepEqual(validate(root), []);
    put('plugins/demo/.claude-plugin/plugin.json',JSON.stringify({name:'demo',version:'2.0.0'}));
    put('plugins/demo/skills/demo/SKILL.md','\u00e7'+'x'.repeat(100001));
    const errors = validate(root).join('\n');
    assert.match(errors,/version mismatch/); assert.match(errors,/100000 bytes/); assert.match(errors,/Portuguese text/);
  } finally { rmSync(root,{recursive:true,force:true}); }
});

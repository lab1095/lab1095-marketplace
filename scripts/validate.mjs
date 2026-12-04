import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative, basename, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const schema = 'https://agent-plugins.org/schemas/1.0.0/';
const companionExtensions = /\.(?:md|mdx|txt|json|yaml|yml|csv)$/i;
const portuguese = new RegExp('[\\u00e3\\u00f5\\u00e7\\u00e1\\u00e9\\u00ed\\u00f3\\u00fa\\u00e2\\u00ea\\u00f4\\u00e0]|\\b(?:voc\\u00ea|n\\u00e3o|p\u0061ra|u\u006da|d\u006fs|d\u0061s|p\u0065lo|p\u0065la|tamb\\u00e9m|ent\\u00e3o|portugu\\u00eas)\\b', 'iu');
function files(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    if (['.git', 'node_modules'].includes(e.name) || (basename(dir) === '.husky' && e.name === '_')) return [];
    const p = join(dir, e.name);
    return e.isDirectory() ? files(p) : e.isFile() ? [p] : [];
  });
}
export function validate(root) {
  const errors = [];
  const report = (p, message) => errors.push(`${relative(root, p)}: ${message}`);
  function json(p) { try { return JSON.parse(readFileSync(p, 'utf8')); } catch (e) { report(p, `cannot read JSON: ${e.message}`); return {}; } }
  const marketplaces = ['.claude-plugin/marketplace.json', '.agents/plugins/marketplace.json'].map(p => json(join(root, p)));
  const pluginsDir = join(root, 'plugins');
  if (!existsSync(pluginsDir)) return ['plugins: missing directory'];
  const names = readdirSync(pluginsDir, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);
  for (const name of names) {
    const dir = join(pluginsDir, name);
    for (const f of ['plugin.json', '.claude-plugin/plugin.json', 'README.md', 'CHANGELOG.md', `skills/${name}/SKILL.md`]) if (!existsSync(join(dir, f))) report(join(dir, f), 'required file missing');
    const main = json(join(dir, 'plugin.json'));
    if (!/^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/.test(name) || main.name !== name) report(dir, 'invalid or mismatched plugin name');
    if (main.$schema !== `${schema}plugin.schema.json`) report(dir, 'incorrect plugin schema');
    if (!/^\d+\.\d+\.\d+(?:-[\w.-]+)?(?:\+[\w.-]+)?$/.test(main.version || '')) report(dir, 'invalid version');
    for (const f of ['.claude-plugin/plugin.json', '.antigravity-plugin/plugin.json']) if (existsSync(join(dir, f))) { const m = json(join(dir, f)); if (m.name !== name || m.version !== main.version) report(join(dir, f), 'name or version mismatch'); }
    for (const market of marketplaces) for (const entry of market.plugins || []) if (entry.name === name && entry.version !== main.version) report(dir, 'marketplace version mismatch');
    const portable = join(dir, 'mcp.json'), claude = join(dir, '.mcp.json');
    if (existsSync(portable) !== existsSync(claude)) report(dir, 'both MCP manifests are required');
    if (existsSync(portable) && existsSync(claude)) {
      const a = json(portable), b = json(claude);
      if (a.$schema !== `${schema}mcp.schema.json`) report(portable, 'incorrect MCP schema');
      const x = a.mcpServers || {}, y = b.mcpServers || {};
      if (JSON.stringify(Object.keys(x).sort()) !== JSON.stringify(Object.keys(y).sort())) report(dir, 'MCP server names differ');
      for (const [key, server] of Object.entries(x)) {
        if (server.url !== y[key]?.url) report(dir, `MCP URL differs: ${key}`);
        if (!['streamable-http','sse'].includes(server.type) || Object.keys(server).some(k => !['type','url','headers'].includes(k))) report(portable, `invalid server: ${key}`);
      }
    }
    const fetched = [...files(join(dir, 'skills')).filter(p => companionExtensions.test(p)), ...['plugin.json','mcp.json'].map(p => join(dir,p)).filter(existsSync)];
    if (fetched.length > 200) report(dir, 'more than 200 fetched files');
    let total = 0; for (const file of fetched) { const size = statSync(file).size; total += size; if (size > 100000) report(file, 'file exceeds 100000 bytes'); }
    if (total > 4000000) report(dir, 'fetched files exceed 4000000 bytes');
  }
  for (const market of marketplaces) for (const entry of market.plugins || []) if (!names.includes(entry.name)) report(pluginsDir, `unknown marketplace plugin: ${entry.name}`);
  for (const file of files(root)) {
    const bytes = readFileSync(file);
    if (bytes.includes(0)) continue;
    const content = bytes.toString('utf8');
    if (content.includes('\ufffd')) continue;
    if (portuguese.test(content)) report(file, 'Portuguese text detected');
    if (/AvenirNextLTPro[^\s"')]*\.otf/i.test(content)) report(file, 'reference to removed font file');
  }
  return errors;
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const errors = validate(process.cwd());
  if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
  else console.log('Validation passed.');
}

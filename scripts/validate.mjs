import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative, basename, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const schema = 'https://agent-plugins.org/schemas/1.0.0/';
const companionExtensions = /\.(?:md|mdx|txt|json|yaml|yml|csv)$/i;
// Escape the prohibited examples so this validator does not flag its own source.
const portuguese = new RegExp('[\\u00e3\\u00f5\\u00e7\\u00e1\\u00e9\\u00ed\\u00f3\\u00fa\\u00e2\\u00ea\\u00f4\\u00e0]|\\b(?:voc\\u00ea|n\\u00e3o|p\u0061ra|u\u006da|d\u006fs|d\u0061s|p\u0065lo|p\u0065la|tamb\\u00e9m|ent\\u00e3o|portugu\\u00eas)\\b', 'iu');
// Proper nouns that legitimately carry Portuguese accents (LAB1095 project names).
const properNouns = ['S\\u00f3lida'].map(name => new RegExp(`\\b${name}\\b`, 'gu'));

function hasPortuguese(content) {
  const stripped = properNouns.reduce((text, name) => text.replace(name, ''), content);
  return portuguese.test(stripped);
}

function files(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    if (['.git', 'node_modules'].includes(entry.name)) return [];
    if (basename(dir) === '.husky' && entry.name === '_') return [];
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return files(path);
    return entry.isFile() ? [path] : [];
  });
}

function readJson(path, report) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    report(path, `cannot read JSON: ${error.message}`);
    return {};
  }
}

function checkMcp(dir, report) {
  const portable = join(dir, 'mcp.json');
  const claude = join(dir, '.mcp.json');
  if (existsSync(portable) !== existsSync(claude)) {
    report(dir, 'both MCP manifests are required');
  }
  if (!existsSync(portable) || !existsSync(claude)) return;

  const agentManifest = readJson(portable, report);
  const claudeManifest = readJson(claude, report);
  if (agentManifest.$schema !== `${schema}mcp.schema.json`) {
    report(portable, 'incorrect MCP schema');
  }
  const agentServers = agentManifest.mcpServers || {};
  const claudeServers = claudeManifest.mcpServers || {};
  if (JSON.stringify(Object.keys(agentServers).sort()) !== JSON.stringify(Object.keys(claudeServers).sort())) {
    report(dir, 'MCP server names differ');
  }
  for (const [name, server] of Object.entries(agentServers)) {
    if (server.url !== claudeServers[name]?.url) report(dir, `MCP URL differs: ${name}`);
    if (!['streamable-http', 'sse'].includes(server.type) ||
        Object.keys(server).some(key => !['type', 'url', 'headers'].includes(key))) {
      report(portable, `invalid server: ${name}`);
    }
  }
}

function skillFiles(dir, report) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    if (entry.isSymbolicLink()) {
      report(path, 'skill links and submodules are not supported');
      return [];
    }
    if (entry.isDirectory()) return skillFiles(path, report);
    if (!entry.isFile()) {
      report(path, 'unsupported skill entry');
      return [];
    }
    return [path];
  });
}

function checkSkillLimits(dir, report) {
  const skillsDir = join(dir, 'skills');
  if (!existsSync(skillsDir)) return;
  for (const entry of readdirSync(skillsDir, { withFileTypes: true })) {
    const skillDir = join(skillsDir, entry.name);
    if (!entry.isDirectory()) {
      report(skillDir, 'skill must be a directory');
      continue;
    }
    const allFiles = skillFiles(skillDir, report);
    const companions = allFiles.filter(file => file !== join(skillDir, 'SKILL.md'));
    if (!allFiles.includes(join(skillDir, 'SKILL.md'))) report(skillDir, 'skill document missing');
    if (companions.length > 40) report(skillDir, 'more than 40 skill companions');
    let bytes = 0;
    for (const file of companions) {
      if (!companionExtensions.test(file)) report(file, 'skill companion must be a text file');
      const size = statSync(file).size;
      if (size > 100000) report(file, 'file exceeds 100000 bytes');
      bytes += size;
    }
    if (bytes > 400000) report(skillDir, 'skill companions exceed 400000 bytes');
  }
}

function isFetchedComponent(path) {
  if (['plugin.json', '.cursor-plugin/plugin.json', '.grok-plugin/plugin.json', 'mcp.json', '.mcp.json'].includes(path)) return true;
  if (/^skills\/[^/]+\/SKILL\.md$/.test(path)) return true;
  if (/^skills\/[^/]+\/.+/.test(path) && companionExtensions.test(path)) return true;
  return /^agents\/[^/]+\.md$/.test(path) || /^commands\/[^/_][^/]*\.md$/.test(path);
}

function pluginFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return pluginFiles(path);
    return entry.isFile() ? [path] : [];
  });
}

function checkFetchLimits(dir, report) {
  const fetched = pluginFiles(dir).filter(file => isFetchedComponent(relative(dir, file)));
  if (fetched.length > 200) report(dir, 'more than 200 fetched files');
  let total = 0;
  for (const file of fetched) {
    const size = statSync(file).size;
    total += size;
    if (size > 100000) report(file, 'file exceeds 100000 bytes');
  }
  if (total > 4000000) report(dir, 'fetched files exceed 4000000 bytes');
}

function checkPlugin(dir, name, marketplaces, report) {
  const required = ['plugin.json', '.claude-plugin/plugin.json', 'README.md', 'CHANGELOG.md', `skills/${name}/SKILL.md`];
  for (const file of required) {
    if (!existsSync(join(dir, file))) report(join(dir, file), 'required file missing');
  }
  const main = readJson(join(dir, 'plugin.json'), report);
  if (!/^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/.test(name) || main.name !== name) {
    report(dir, 'invalid or mismatched plugin name');
  }
  if (main.$schema !== `${schema}plugin.schema.json`) report(dir, 'incorrect plugin schema');
  if (!/^\d+\.\d+\.\d+(?:-[\w.-]+)?(?:\+[\w.-]+)?$/.test(main.version || '')) {
    report(dir, 'invalid version');
  }
  for (const file of ['.claude-plugin/plugin.json', '.antigravity-plugin/plugin.json']) {
    const path = join(dir, file);
    if (!existsSync(path)) continue;
    const manifest = readJson(path, report);
    if (manifest.name !== name || manifest.version !== main.version) {
      report(path, 'name or version mismatch');
    }
  }
  for (const marketplace of marketplaces) {
    for (const entry of marketplace.plugins || []) {
      if (entry.name === name && entry.version !== main.version) report(dir, 'marketplace version mismatch');
    }
  }
  checkMcp(dir, report);
  checkSkillLimits(dir, report);
  checkFetchLimits(dir, report);
}

function checkText(root, report) {
  for (const file of files(root)) {
    const bytes = readFileSync(file);
    if (bytes.includes(0)) continue;
    const content = bytes.toString('utf8');
    if (content.includes('\ufffd')) continue;
    if (hasPortuguese(content)) report(file, 'Portuguese text detected');
    if (/AvenirNextLTPro[^\s"')]*\.otf/i.test(content)) report(file, 'reference to removed font file');
  }
}

export function validate(root) {
  const errors = [];
  const report = (path, message) => errors.push(`${relative(root, path)}: ${message}`);
  const marketplaces = ['.claude-plugin/marketplace.json', '.agents/plugins/marketplace.json']
    .map(path => readJson(join(root, path), report));
  const pluginsDir = join(root, 'plugins');
  if (!existsSync(pluginsDir)) return ['plugins: missing directory'];
  const names = readdirSync(pluginsDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => entry.name);
  for (const name of names) checkPlugin(join(pluginsDir, name), name, marketplaces, report);
  for (const marketplace of marketplaces) {
    for (const entry of marketplace.plugins || []) {
      if (!names.includes(entry.name)) report(pluginsDir, `unknown marketplace plugin: ${entry.name}`);
    }
  }
  checkText(root, report);
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const errors = validate(process.cwd());
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else {
    console.log('Validation passed.');
  }
}

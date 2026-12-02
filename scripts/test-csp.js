#!/usr/bin/env node

/**
 * CSP test for the GA4 allowlist.
 * Evaluates lib/csp.ts getCSP(false) and the non-embed policy in next.config.js.
 */

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

function loadGetCSP() {
  const source = fs
    .readFileSync(path.join(root, 'lib/csp.ts'), 'utf8')
    .replace('export function getCSP', 'function getCSP')
    .replace('isDevelopment: boolean = false', 'isDevelopment = false')
    .replace(': Record<string, string[]>', '')
    .replace(' as string[]', '');
  return new Function(`${source}\nreturn getCSP;`)();
}

function parseDirectives(policy) {
  const directives = {};
  for (const part of policy.split(';')) {
    const tokens = part.trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) continue;
    directives[tokens[0]] = tokens.slice(1);
  }
  return directives;
}

function assertIncludes(list, host, label) {
  if (!list || !list.includes(host)) {
    throw new Error(`${label} is missing ${host}`);
  }
}

function assertExcludes(list, host, label) {
  if (list && list.includes(host)) {
    throw new Error(`${label} unexpectedly allows ${host}`);
  }
}

const GA_SCRIPT = 'https://www.googletagmanager.com';
const GA_CONNECT = [
  'https://www.google-analytics.com',
  'https://analytics.google.com',
  'https://region1.google-analytics.com',
  'https://www.googletagmanager.com',
  'https://stats.g.doubleclick.net',
];

const getCSP = loadGetCSP();
const production = parseDirectives(getCSP(false));
const development = parseDirectives(getCSP(true));

for (const directive of ['script-src', 'script-src-elem']) {
  assertIncludes(production[directive], GA_SCRIPT, `production ${directive}`);
  assertIncludes(development[directive], GA_SCRIPT, `development ${directive}`);
  for (const host of GA_CONNECT) {
    if (host === GA_SCRIPT) continue;
    assertExcludes(production[directive], host, `production ${directive}`);
  }
}

for (const host of GA_CONNECT) {
  assertIncludes(production['connect-src'], host, 'production connect-src');
  assertIncludes(development['connect-src'], host, 'development connect-src');
}

if (!production['img-src'].includes('https:')) {
  throw new Error('production img-src no longer allows the https: scheme; add explicit GA image hosts');
}

assertExcludes(production['script-src'], "'unsafe-eval'", 'production script-src');
assertIncludes(development['script-src'], "'unsafe-eval'", 'development script-src');

const nextConfig = fs.readFileSync(path.join(root, 'next.config.js'), 'utf8');
const policies = [...nextConfig.matchAll(/key: 'Content-Security-Policy',\s*\n?\s*value: "([^"]+)"/g)].map((match) => match[1]);
if (policies.length !== 2) {
  throw new Error(`expected embed and default CSP strings in next.config.js, found ${policies.length}`);
}

const [embedPolicy, defaultPolicy] = policies.map(parseDirectives);
assertIncludes(defaultPolicy['script-src'], GA_SCRIPT, 'next.config.js script-src');
if (defaultPolicy['script-src-elem']) {
  assertIncludes(defaultPolicy['script-src-elem'], GA_SCRIPT, 'next.config.js script-src-elem');
}
for (const host of GA_CONNECT) {
  assertIncludes(defaultPolicy['connect-src'], host, 'next.config.js connect-src');
}
if (!defaultPolicy['img-src'].includes('https:')) {
  throw new Error('next.config.js img-src no longer allows the https: scheme; add explicit GA image hosts');
}

assertExcludes(embedPolicy['script-src'], GA_SCRIPT, 'embed script-src');
for (const host of GA_CONNECT) {
  assertExcludes(embedPolicy['connect-src'], host, 'embed connect-src');
}

console.log('CSP GA4 allowlist checks passed.');
console.log('production script-src includes', GA_SCRIPT);
console.log('production connect-src includes', GA_CONNECT.join(' '));
console.log('img-src allows the https: scheme, so explicit GA image hosts were not added.');

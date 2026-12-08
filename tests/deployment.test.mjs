import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdtemp, writeFile, chmod, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, delimiter } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { forestAssets, vercelOrigin, verifyForestAssets } from '../scripts/verify-deployment.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

test('deployment URL parsing accepts official CLI output and rejects other origins', () => {
  assert.equal(vercelOrigin('https://beyond-bug-example.vercel.app\n'), 'https://beyond-bug-example.vercel.app');
  assert.equal(vercelOrigin('{"url":"beyond-bug-example.vercel.app"}'), 'https://beyond-bug-example.vercel.app');
  for (const value of ['https://example.com', 'https://user:pass@beyond-bug.vercel.app', 'https://beyond-bug.vercel.app/path', 'https://beyond-bug.vercel.app:444', '{"url":null}']) {
    assert.throws(() => vercelOrigin(value));
  }
});

test('verification confirms all forest asset hashes without making real network calls', async () => {
  const requested = [];
  const matches = await verifyForestAssets('https://beyond-bug.vercel.app', async url => {
    const path = new URL(url).pathname;
    requested.push(path);
    const bytes = await readFile(new URL(`../public${path}`, import.meta.url));
    return new Response(bytes, { headers: { 'content-type': path.endsWith('.svg') ? 'image/svg+xml' : 'image/webp' } });
  });
  assert.deepEqual(matches, forestAssets);
  assert.equal(requested.length, forestAssets.length);
});

test('404, HTML fallback and wrong image versions never report deployment success', async () => {
  await assert.rejects(verifyForestAssets('https://beyond-bug.vercel.app', async () => new Response('Not found', { status: 404 })), /HTTP 404/);
  await assert.rejects(verifyForestAssets('https://beyond-bug.vercel.app', async () => new Response('<html>Return to ecosystem</html>', { headers: { 'content-type': 'text/html' } })), /page instead/);
  await assert.rejects(verifyForestAssets('https://beyond-bug.vercel.app', async () => new Response('old image', { headers: { 'content-type': 'image/webp' } })), /another version/);
});

test('publishing stops before linking or deployment if the existing project is inaccessible', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'beyondbug-deploy-test-'));
  try {
    const log = join(directory, 'commands');
    const fake = join(directory, 'npx');
    await writeFile(fake, '#!/usr/bin/env bash\nprintf "%s\\n" "$*" >> "$BEYONDBUG_TEST_LOG"\ncase "$3" in\n--version|whoami) exit 0;;\nproject) exit 17;;\n*) exit 99;;\nesac\n');
    await chmod(fake, 0o755);
    const result = spawnSync('bash', ['scripts/deploy-vercel.sh'], {
      cwd: root,
      env: { ...process.env, VERCEL_ORG_ID: '', VERCEL_PROJECT_ID: '', PATH: `${directory}${delimiter}${process.env.PATH}`, BEYONDBUG_TEST_LOG: log },
      encoding: 'utf8',
    });
    assert.equal(result.status, 17);
    const commands = await readFile(log, 'utf8');
    assert.match(commands, /project inspect beyond-bug --scope netclub/);
    assert.doesNotMatch(commands, / link | deploy | promote /);
  } finally { await rm(directory, { recursive: true, force: true }); }
});

test('failed sign-in gives recovery instructions and never links or uploads code', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'beyondbug-login-test-'));
  try {
    const log = join(directory, 'commands');
    const fake = join(directory, 'npx');
    await writeFile(fake, '#!/usr/bin/env bash\nprintf "%s\\n" "$*" >> "$BEYONDBUG_TEST_LOG"\ncase "$3" in\n--version) exit 0;;\nwhoami) exit 1;;\nlogin) printf "Error: fetch failed\\n" >&2; exit 1;;\n*) exit 99;;\nesac\n');
    await chmod(fake, 0o755);
    const result = spawnSync('bash', ['scripts/deploy-vercel.sh'], {
      cwd: root,
      env: { ...process.env, VERCEL_ORG_ID: '', VERCEL_PROJECT_ID: '', PATH: `${directory}${delimiter}${process.env.PATH}`, BEYONDBUG_TEST_LOG: log },
      encoding: 'utf8',
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /No code was uploaded or promoted/);
    assert.match(result.stderr, /NEW device URL/);
    assert.match(result.stderr, /phone hotspot/);
    const commands = await readFile(log, 'utf8');
    assert.match(commands, / login/);
    assert.doesNotMatch(commands, / project | link | deploy | promote /);
  } finally { await rm(directory, { recursive: true, force: true }); }
});

test('the verification CLI executes when invoked by a relative script path', context => {
  const environment = { ...process.env };
  delete environment.NODE_TEST_CONTEXT;
  const result = spawnSync(process.execPath, ['scripts/verify-deployment.mjs', 'https://example.com'], { cwd: root, encoding: 'utf8', env: environment });
  if (result.error?.code === 'EPERM') {
    context.skip('The agent sandbox forbids spawning a child Node executable; the CLI was checked directly in a shell.');
    return;
  }
  assert.ifError(result.error);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Expected an HTTPS Vercel deployment URL/);
});

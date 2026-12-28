import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import YAML from 'yaml';
import { root } from '../scripts/lib.mjs';

test('workflow files pin third-party actions to full SHAs and keep release/version guards', async () => {
  const workflowFiles = (await fs.readdir(root + '.github/workflows')).sort();
  assert.deepEqual(workflowFiles, ['release.yml', 'validate.yml', 'version-pr.yml']);
  for (const name of workflowFiles) {
    const wf = YAML.parse(await fs.readFile(root + '.github/workflows/' + name, 'utf8'));
    assert.equal(wf.on?.schedule, undefined, `${name} should not define a scheduled GitHub Actions trigger`);
    for (const [jobName, job] of Object.entries(wf.jobs)) {
      if (job.uses && !job.uses.startsWith('./')) assert.match(job.uses, /@[a-f0-9]{40}$/, `${name}:${jobName}`);
      for (const step of job.steps || []) {
        if (step.uses && !step.uses.startsWith('./')) assert.match(step.uses, /@[a-f0-9]{40}$/, `${name}:${jobName}`);
      }
    }
  }
  const rel = YAML.parse(await fs.readFile(root + '.github/workflows/release.yml', 'utf8'));
  assert.ok(rel.jobs.guard);
  assert.equal(rel.jobs.guard.if, "github.ref != 'refs/heads/main'");
  const vp = YAML.parse(await fs.readFile(root + '.github/workflows/version-pr.yml', 'utf8'));
  assert.equal(vp.concurrency.group, 'version-plugin');
  assert.equal(vp.concurrency['cancel-in-progress'], false);
});

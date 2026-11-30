// Commits the changes in a checkout of the results branch through GitHub's API instead of `git push`.
// GitHub signs a commit it creates for a GitHub App token, such as the workflow's GITHUB_TOKEN, so the commit is
// verified and passes a ruleset that requires signed commits, which a commit made on the runner would not.
//
// Usage: GITHUB_TOKEN=... GITHUB_REPOSITORY=owner/repo node scripts/commit-results.mjs <checkout> <branch> <message>
// Every new or changed file in <checkout> (as `git status` sees it) goes into one commit on top of <branch>.
// Deletions aren't supported: publishing only ever adds files. The branch moves only by fast-forward, so a
// commit that landed in the meantime makes this fail instead of being overwritten.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const [dir, branch, message] = process.argv.slice(2);
const { GITHUB_TOKEN: token, GITHUB_REPOSITORY: repo, GITHUB_API_URL: apiUrl = 'https://api.github.com' } = process.env;
if (!dir || !branch || !message || !token || !repo) {
  console.error('usage: GITHUB_TOKEN=... GITHUB_REPOSITORY=owner/repo commit-results.mjs <checkout> <branch> <message>');
  process.exit(2);
}

const api = async (method, route, body) => {
  const res = await fetch(`${apiUrl}/repos/${repo}/${route}`, {
    method,
    headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28' },
    body: body && JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${method} ${route}: ${res.status} ${await res.text()}`);
  return res.json();
};

// `git status --porcelain -z` lists new and changed files; -uall lists files in new folders one by one.
const status = execFileSync('git', ['-C', dir, 'status', '--porcelain', '-z', '-uall'], { encoding: 'utf8' });
const files = [];
for (const entry of status.split('\0').filter(Boolean)) {
  const code = entry.slice(0, 2), file = entry.slice(3);
  if (code.includes('D') || code.includes('R')) throw new Error(`can't commit a deletion or rename: ${entry}`);
  files.push(file);
}
if (!files.length) {
  console.log('nothing to commit');
  process.exit(0);
}

const head = (await api('GET', `git/ref/heads/${branch}`)).object.sha;
const local = execFileSync('git', ['-C', dir, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
if (head !== local) throw new Error(`${branch} moved since the checkout (${local.slice(0, 7)} -> ${head.slice(0, 7)}); run again`);
const baseTree = (await api('GET', `git/commits/${head}`)).tree.sha;

const tree = [];
for (const file of files) {
  const content = fs.readFileSync(path.join(dir, file)).toString('base64');
  const blob = await api('POST', 'git/blobs', { content, encoding: 'base64' });
  tree.push({ path: file, mode: '100644', type: 'blob', sha: blob.sha });
}
const newTree = await api('POST', 'git/trees', { base_tree: baseTree, tree });
// No author or committer: GitHub fills in the token's app and signs the commit.
const commit = await api('POST', 'git/commits', { message, tree: newTree.sha, parents: [head] });
await api('PATCH', `git/refs/heads/${branch}`, { sha: commit.sha, force: false });
console.log(`committed ${files.length} files to ${branch} as ${commit.sha.slice(0, 7)}, verified: ${commit.verification?.verified}`);

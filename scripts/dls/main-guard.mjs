/* Deploy guard (user 27/11): GitHub free plan cannot protect `main`, so the Vercel build refuses commits that did
 * not come through the checkpoint flow (merge dls-refactor → main, or scripts/git-checkpoint.sh). Applies to every
 * agent (Claude, Codex, people). Local runs (no VERCEL env) are skipped. */
const msg = process.env.VERCEL_GIT_COMMIT_MESSAGE ?? null;
const ref = process.env.VERCEL_GIT_COMMIT_REF ?? '';
if (msg === null || ref !== 'main') process.exit(0);
const ok = /^merge dls-refactor → main|^Merge (remote-tracking )?branch '?(origin\/)?dls-refactor|^checkpoint:|^Merge pull request .* from [^ ]*dls-refactor/m.test(msg);
if (!ok) {
  console.error(`main-guard: commit on main is not a merge from dls-refactor / checkpoint.\n  message: ${msg.split('\n')[0]}\n  Fix: work on dls-refactor, run the checks, then scripts/git-checkpoint.sh save "<what changed in DS>".`);
  process.exit(1);
}
console.log('main-guard: PASS');

#!/usr/bin/env node
// Stage 2 of the pipeline. discover.mjs finds theme-shaped repositories; this
// decides them.
//
// Until now this registry had a queue and no drain: the sweep filled
// data/candidates.json and only a human moving rows by hand could empty it.
// The sibling plugin registry routes theme-looking finds here too, so the
// backlog was arriving from two directions and leaving from none.
//
// What this proves is narrow, and the evidence string says exactly what it is:
// this file was fetched from the repo's default branch and it carries this
// key. It is not "we installed it and the UI changed" — nothing can assert
// that from outside — but it is a claim a reader can click and check, which
// `status: verified` on its own never was.
//
// The name gate lives in theme-name.mjs. This script used to say it did not
// re-open that question because "discover.mjs already routes name-first" --
// but routed rows, the ones the plugins registry hands over, skip the gate on
// purpose ("the routing IS the gate"). So one whole lane arrived un-gated and
// was admitted by a rule that assumed the gate had run: a bare
// `package.json#dsh.bundle` proves the repo installs into dsh, never that it
// restyles anything. `chenyangcun/dsh-command-palette` came in that way.
//
// So an install-path-only proof is never admitted on its own. It is backed by
// a real restyle signal in the tree (a `--dsw-*` override, or the ThemeRuntime)
// or it is held for review, never rejected: a launcher and a skin can look
// identical from outside, and that is a human's call. The name gate used to
// stand in for that signal, but for the topic lane the gate is what queued the
// row in the first place, so it proved nothing twice: on 2026-09-02 it admitted
// a model switcher because "skin" was in the repo name.
//
// Two more things the same day taught this file:
//   - a token *mention* is not an override. `var(--dsw-bg)` is a consumer; a
//     skin writes `--dsw-bg:`. The regex now wants the declaration, and it is
//     also run over scripts, because a skin that ships its sheet from
//     client.js (`--dsw-font-family: ${SERIF}`) is still a skin.
//   - a hand decision has to outlive the next run. A candidate carrying
//     `hold: "<why>"` is a human's call already made; this script leaves it in
//     the queue untouched instead of re-deciding it by machine.
//
// Usage:
//   node scripts/triage.mjs                drain data/candidates.json
//   node scripts/triage.mjs --dry-run      decide everything, write nothing
//   node scripts/triage.mjs --prove        re-prove entries already listed
//   node scripts/triage.mjs --prove --evidence=test-engine
//                                          re-prove only rows whose receipt matches
//   node scripts/triage.mjs --limit 20     stop after 20 repos
//   node scripts/triage.mjs --report f.json  write the full per-repo trace
//
// Env: GITHUB_TOKEN (one tree call per unsettled repo; raw reads need none)
// Needs `npm install` once: the peer gate uses the semver release dsh pins.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import semver from "semver";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const TODAY = new Date().toISOString().slice(0, 10);
const TOKEN = process.env.GITHUB_TOKEN ?? "";
// The dsh release entries are stamped as verified against. Bump only after
// re-checking that what this prover reads has not moved.
//
// Re-checked against 0.1.1-rc.2 (npm `latest` since 2026-08-21): the `--dsw-*`
// token stylesheet, packages/client/ui-theme/src/styles/, is byte-identical to
// rc.8, and @deepseek-ai/dsh-client-ui-theme keeps its name, so every
// token-override theme in here is checked under the contract it was checked
// under before. Skins that target the shell's compiled class names are the
// other half, and six client `.module.css` files moved between the two tags:
//
//   ui-conversation/.../chat/AssistantMarkdown.module.css
//   ui-conversation/.../chat/ChatView.module.css
//   ui-conversation/.../skeleton/ConversationRoot.module.css
//   ui-primitives/src/markdown/MarkdownText.module.css
//   ui-subagent/.../SubagentHeaderLineage.module.css
//   ui-user-questions/.../QuestionComposer.module.css
//
// Their hashes moved, so a hash-targeting skin aimed at any of those six may
// no longer reach anything. That is why this registry records HOW a theme
// reaches the UI and not just that it does: the bump is safe for the token
// lane and explicitly is not a re-verification of the hash lane.
//
// 2026-09-18: re-read at 0.1.5-rc.2 (npm `latest` since 2026-09-10) against
// 0.1.1-rc.2. Token lane: packages/client/ui-theme/src/styles/ declares 357
// `--dsw-*` tokens where it declared 350, and none of the 350 went away, so
// every override written against the old set still names a real token; the
// package is still @deepseek-ai/dsh-client-ui-theme. ThemeRuntime lane: still
// `export class ThemeRuntime` in that package's client entry. Hash lane: 120
// client `.module.css` files changed, so the caveat above applies with more
// force — this bump says nothing about hash-targeting skins.
//
// 2026-09-29: re-read at 0.1.7-rc.2 (npm `latest` since 2026-09-24) against
// 0.1.5-rc.2. Token lane: styles/ declares 395 `--dsw-*` tokens where it
// declared 357, and none of the 357 went away. But a name can stay declared
// and stop being read, and two did: `--dsw-specific-tip` (queue dock, todo
// panel, goal bar) and `--dsw-font-s-strong-14` (chat turn status) have no
// reader left. Those three panels and the menus now paint from
// `--dsw-specific-menu`, whose default moved from `var(--dsw-alias-bg-layer-3)`
// to a literal translucent fill, and which `html[data-platform='darwin'] body`
// sets again, beating a `body` override on the macOS desktop shell. On
// dshthemes' frozen sheets, 48 of the 145 listed third-party sheets that
// declare a token reached those surfaces only through bg-layer-3 or
// specific-tip, so those surfaces go stock; no sheet relied on the dead tokens
// alone. ThemeRuntime lane: still `export class ThemeRuntime` in the same
// package. Install lane: the plugin manager still refuses a package without
// `dsh.bundle`, and `dsh.client.inject` is still a list of package names.
// Hash lane: 9 of 0.1.5-rc.2's 87 hashed module prefixes are gone (eight
// module stylesheets deleted, PermissionSelect moved to ui-permission-presets);
// 10 of the 42 frozen sheets aimed at a live 0.1.5-rc.2 class lose at least
// one target, none lose all. The caveat above still stands for that lane.
//
// 2026-09-30: re-read at 0.2.0-rc.2 (npm `latest` since 2026-09-29) against
// 0.1.7-rc.2. Token lane: styles/ declares 403 `--dsw-*` tokens where it
// declared 395, none went away, and no existing declaration changed value.
// One name lost its only reader: `--dsw-alias-interactive-bg-hover-accent`
// painted PDF-preview text selection, which now reads the new
// `--dsw-alias-bg-document-selection`, a literal mix of static-blue-500. On
// dshthemes' frozen sheets, 64 of 244 set the old token and 44 of those set
// no static-blue-500, so their PDF selection goes stock. Four more surfaces
// moved onto new tokens declared on `body` like the rest: the turn trigger
// (`--dsw-alias-turn-trigger-bg[-hover]`, which defaults to markdown-code-block
// in light but interactive-bg-hover in dark), the switch thumb, sticky menu
// group headers, and the text shimmer (a gradient before, now a colour).
// ThemeRuntime lane: client/index.ts is byte-identical, still `export class
// ThemeRuntime`, same package name and exports. Install lane: profile.ts gains
// one line (a shipped optional bundle), and plugin-compatibility.ts,
// plugin-manager operations.ts and client/modules are byte-identical, so a
// package without `dsh.bundle` is still refused and `dsh.client.inject` is
// still a list of package names. Hash lane: 7 of 0.1.7-rc.2's 119 hashed
// module prefixes are gone, all in dsh-client-ui-schedule; the 44 frozen
// sheets aimed at a live 0.1.7-rc.2 class keep every target. What moved is
// the install gate's reach: a caret on 0.x stops at the minor, so this bump is
// only honest with `peerRefusal()` below, which this file lacked until today.
//
// 2026-10-19: re-read at 0.2.1-rc.2 (npm `latest` since 2026-10-19, npm
// time.modified 06:29:58Z) against 0.2.0-rc.2. Token lane: styles/ declares 403
// `--dsw-*` tokens at both, none added, none removed. Two value changes, both
// for the new font settings: base.css declares `--dsw-font-family` on `body`
// as well as `:root` (so a skin's `:root`/`html` override no longer reaches the
// page; dshthemes /notes/dsh-021-font-token-and-engines), and the markdown code
// fonts follow `--dsh-code-font-size`. ThemeRuntime lane: client/index.ts
// moved (font settings group, size shortcuts) but still `export class
// ThemeRuntime`, same package name, one export added (`./locale/*.json`).
// Install lane: the plugin manager still refuses a package without
// `dsh.bundle`, and `dsh.client.inject` is still a list of package names
// (client/modules manifest.ts only gained a release identity). The gate file
// is the one `peerRefusal()` below already ports (sha256 3aaddccc...): an own
// `engines.dsh` decides alone. Hash lane: all 115 of 0.2.0-rc.2's hashed
// module prefixes kept, 13 new (dshthemes scripts/skin-contract.mjs,
// 2026-10-17). As with every bump, rows already listed keep their stamp
// (precedent #104, #117, #63); this one only dates proofs made from now on.
//
// 2026-11-02: re-read at 0.2.1-rc.5 (npm `latest` and `next` since 2026-10-29,
// npm time 14:15:23Z) against 0.2.1-rc.2. rc.5 is rc.3 plus 13 UI/ACP fixes.
// Token lane: styles/ is byte-identical; the ui-theme package moved only its
// version. ThemeRuntime lane: client/index.ts byte-identical. Install lane:
// plugin-compatibility.ts (sha256 3aaddccc...), plugin-manager index.ts and
// operations.ts, and profile.ts byte-identical. Hash lane: all 128 of rc.2's
// hashed module prefixes kept, one new (`T3y5qq_`, dsh-client-ui-entry-
// customization); the 44 frozen sheets that hit a live class keep every
// target. What moves is the runtime the ranges are read against: of 707
// readable manifests, rc.2 refuses 104 and rc.5 refuses 99. Nine ranges that
// start at rc.3 or rc.5 now pass; four that pin rc.2 exactly now fail.
//
// 2026-11-07: re-read at 0.2.2-rc.1 (npm `latest` and `next` since 2026-11-04,
// npm time 09:20:32Z, tag dsh-v0.2.2-rc.1) against 0.2.1-rc.5. Token lane:
// styles/ declares 414 `--dsw-*` tokens where it declared 403. Twelve added
// (six `--dsw-alias-illustration-*`, `--dsw-alias-state-done-primary`, five
// statics); `--dsw-menu-surface-fill` changed value in both schemes. One gone:
// `--dsw-specific-sidebar-nav-item-hover`, whose only reader, the settings nav
// hover (ui-settings-general SettingsRoot), now paints from
// `--dsw-alias-interactive-bg-hover`. Of dshthemes' 279 frozen sheets that
// declare a token, 125 set the gone one and 8 of those set no
// interactive-bg-hover, so their settings nav hover goes stock. ThemeRuntime
// lane: still `export class ThemeRuntime`, same package name and exports; a
// theme definition may now carry `icons` (SVG replacements), which is additive.
// Install lane: plugin-compatibility.ts is byte-identical (sha256 3aaddccc...);
// the plugin manager still refuses a package without `dsh.bundle`;
// `dsh.client.inject` is still a list of package names; the `web` profile
// template moved to @deepseek-ai/dsh-official-bundles with the same bundles.
// New in this lane: `dsh.bundle.platforms` (app-boot bundle-platform.ts). A
// list that excludes the host installs but is not activated (exit 1); a
// malformed one fails the install on every host. No listed or queued row
// declares it (888 readable manifests, 2026-11-07), so it is not ported; port
// it when one does. Hash lane: 127 of rc.5's 129 hashed module prefixes kept
// (`Qg_5Eq_` ui-workspace and `lyqg2a_` sidebar-documentpreview gone, one
// new); the 54 frozen sheets that hit a live rc.5 class keep every target.
// Runtime: of 757 readable listed manifests, rc.5 refuses 103 and rc.1
// refuses 100. Seven ranges that start at 0.2.2-alpha.3 or rc.1 now pass;
// four that cap below 0.2.2 or pin earlier releases exactly now fail.
//
// 2026-12-08: re-read at 0.2.2-rc.5 (npm `latest` and `next` since
// 2026-11-18, npm time 13:17:23Z, tag dsh-v0.2.2-rc.5) against 0.2.2-rc.1.
// Token lane: styles/ declares 450 `--dsw-*` tokens where it declared 414.
// None went away and no existing declaration changed value (the styles/ diff
// removes no line). The 36 new ones name surfaces that components used to
// colour themselves: cards, hover cards, the JSON tree, context-meter charts,
// the toast action, tooltip label, guide hero, upload track, and nine
// `--dsw-specific-sidebar-*` glass/wash/tint tokens set only under
// `html[data-platform='darwin'] body`. All 217 rc.1 tokens with a reader still
// have one; 13 lost some readers to the new aliases, which default to the
// statics those components read before (`--dsw-alias-card-fill` is
// `var(--dsw-static-neutral-50)`), so a skin that sets the static on :root or
// body still reaches them. ThemeRuntime lane: still `export class
// ThemeRuntime`, same package name and exports; its first snapshot now starts
// from the host's boot palette. Install lane: plugin-compatibility.ts is
// byte-identical (sha256 3aaddccc...); the plugin manager still refuses a
// package without `dsh.bundle`; client/modules manifest.ts (`inject`) is
// byte-identical. bundle-platform.ts accepts `wsl` from rc.2, and a listed
// row now declares `dsh.bundle.platforms`, so the rule is ported below as
// platformRefusal(). Hash lane: from rc.2 the client bundles are minified,
// without the `dsh-css:` region comments the extraction keyed on, so
// prefixes were read from the whole file at both tags: 127 of rc.1's 128 kept
// (`zwW4-W_` ui-settings-account gone, six new); the 56 frozen sheets that hit
// a live rc.1 class keep every target.
// Runtime: of 871 readable listed manifests, rc.1 refuses 102 and rc.5
// refuses 94: eight whose range or version list starts after rc.1 now pass,
// none now fail. Of the 12-06 queue's 215 readable manifests, 13 pass that
// rc.1 refused.
//
// 2026-12-19: re-read at 0.3.0-rc.4 (npm `latest` and `next` since
// 2026-12-17, npm time 12:17:16Z, tag dsh-v0.3.0-rc.4 22a53e17f6) against
// 0.2.2-rc.5 (9c2670d3bc, an ancestor, as is 0.2.3-alpha.4). Token lane:
// styles/ declares 453 `--dsw-*` tokens where it declared 450. Three added
// (`--dsw-alias-bg-presentation-stage`, `--dsw-alias-appearance-selected-fill`
// and `-border`), none removed, no existing declaration changed (the styles/
// diff removes no declaration line); scrollbar.css registers
// `--dsh-scrollbar-thumb{,-hover}` as `<color>` properties. One token lost its
// only reader: `--dsw-alias-bg-overlay` painted the ask-user option number
// badge, which now reads `--dsw-alias-bg-module-platform`; of dshthemes' 533
// frozen sheets, 196 set the old one and 45 of those set no module-platform.
// ThemeRuntime lane: same package name and exports, still `export class
// ThemeRuntime` with `overrideTokens`; ui-theme now also publishes the
// `useTheme` standard prop (upgrade guide v0.2.3-alpha.2/theme-standard-prop).
// Its stock sheets are no longer appended by its own apply() as `<style
// data-plugin-css>`: they are module stylesheets that ui-renderer installs in
// document.head as `<style data-plugin data-path>`. Install lane:
// plugin-compatibility.ts is byte-identical (2e4ca5736a, sha256 3aaddccc...);
// plugin-manager operations.ts is byte-identical, so a package without
// `dsh.bundle` is still refused; package-manifest types.ts is byte-identical,
// so `dsh.client.inject` is still a list of package names. bundle-platform.ts
// changed one line (the error keeps `platforms` as a field): same check, same
// names, so platformRefusal() below is unchanged. Hash lane: 152 of rc.5's 156
// `xxxxxx_` module prefixes kept (QsffPG_ ui-jobs and ZKlsPq_ ui-subagent
// gone, and dsh-client-ui-settings-plugins and -settings-plugin-inventory are
// gone with theirs); of the 57 frozen sheets that hit a live rc.5 class, 48
// keep every target, 9 lose some, none lose all. The shell packages rc.5
// compiled into dsh-web-frontend (ui-primitives, ui-slots, ui-dockkit) ship as
// their own packages with `xxxxxx_` names (upgrade guide
// v0.2.3-alpha.2/client-packages-dynamic-plugins), and web-frontend's
// vite-named `_name_hash_n` classes drop from 380 to 8; 8 frozen sheets aimed
// at one or two of the 372 lose those targets. Runtime: of 1005 readable
// listed manifests, rc.5 refuses 107 and rc.4 refuses 158: 66 whose range
// stops below 0.3.0 (`^0.2.x`, `<0.3.0-0`, exact lists) now fail, 15 that
// start at a 0.3.0 prerelease now pass. Of the 12-19 queue's 167 readable
// manifests, 28 pass that rc.5 refused and 19 fail that rc.5 admitted. Rows
// already listed keep their stamp, as with every bump.
//
// 2026-12-27: re-read at 0.4.0-rc.1 (published 2026-12-26T16:31Z, npm `latest`
// since 2026-12-27, tag dsh-v0.4.0-rc.1 a27af8b272) against 0.3.0-rc.4, an
// ancestor. Token lane: the same 453 `--dsw-*` tokens, no declaration changed.
// One seam moved outside it: content inside the Chat transcript no longer
// inherits `--dsh-chat-content-width` and `--dsh-composer-card-max-width`
// (upgrade guide v0.4.0-alpha.2/transcript-width-variables). ThemeRuntime lane:
// still `export class ThemeRuntime` with `register` and `overrideTokens`.
// Install lane: plugin-compatibility.ts, bundle-platform.ts and
// package-manifest types.ts are byte-identical, so peerRefusal() and
// platformRefusal() stand. The hash lane was not re-measured. Rows already
// listed keep their stamp, as with every bump.
const DSH_VERSION = process.env.DSH_VERSION ?? "0.4.0-rc.1";

const argv = process.argv.slice(2);
const has = (f) => argv.includes(f);
// Both spellings. `--evidence=x` used to parse as an unknown token and fall
// back silently, which turns a targeted pass into a whole-registry one.
const opt = (f, d) => {
  const inline = argv.find((a) => a.startsWith(`${f}=`));
  if (inline) return inline.slice(f.length + 1) || d;
  const i = argv.indexOf(f);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : d;
};
const DRY = has("--dry-run");
const PROVE = has("--prove");
// A rule change invalidates a nameable slice, not the whole shelf. Re-proving
// 486 rows to fix one re-dates 485 the change never touched.
const EVIDENCE_FILTER = opt("--evidence", null);
const LIMIT = Number(opt("--limit", Infinity));
const REPORT = opt("--report", null);
const CONCURRENCY = Number(opt("--concurrency", 6));

const read = (rel) => JSON.parse(readFileSync(join(ROOT, rel), "utf8"));
const write = (rel, v) => writeFileSync(join(ROOT, rel), `${JSON.stringify(v, null, 2)}\n`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const addDays = (iso, n) => new Date(Date.parse(iso) + n * 86400000).toISOString().slice(0, 10);

// --- fetchers ---------------------------------------------------------------

// Files come off raw.githubusercontent, which costs no GitHub API budget.
// "Not there" and "could not read it" both return null, and only the first is
// evidence. A repo with an unread file is recorded here, and nothing that rests
// on an absence is written for it. The plugins prover learned this on
// 2026-12-25, when a 503 moved a listed row to a sibling directory.
const unread = new Set();
async function raw(repo, path) {
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const res = await fetch(`https://raw.githubusercontent.com/${repo}/HEAD/${path}`, {
        headers: { "user-agent": "awesome-dsh-themes-triage" },
        signal: AbortSignal.timeout(15000),
      });
      if (res.status === 404) return null;
      if (res.status === 429 || res.status >= 500) { await sleep(1500 * (attempt + 1)); continue; }
      if (!res.ok) return null;
      const text = await res.text();
      return text.length > 300000 ? text.slice(0, 300000) : text;
    } catch { await sleep(800 * (attempt + 1)); }
  }
  unread.add(repo.toLowerCase());
  return null;
}

let apiCalls = 0;
async function gh(path) {
  for (let attempt = 0; attempt < 5; attempt++) {
    let res;
    try {
      res = await fetch(`https://api.github.com${path}`, {
        headers: {
          accept: "application/vnd.github+json",
          "user-agent": "awesome-dsh-themes-triage",
          ...(TOKEN ? { authorization: `Bearer ${TOKEN}` } : {}),
        },
        signal: AbortSignal.timeout(25000),
      });
      apiCalls += 1;
    } catch { await sleep(1500 * (attempt + 1)); continue; }
    if (res.status === 404) return { __missing: true };
    if (res.status === 403 || res.status === 429) {
      const reset = Number(res.headers.get("x-ratelimit-reset") ?? 0) * 1000;
      await sleep(Math.min(Math.max(5000, reset - Date.now() + 2000), 65000));
      continue;
    }
    // A 5xx is GitHub failing, not an answer about the repo. Returning null on
    // the first one rejected five readable repos as "tree unreadable" on
    // 2026-11-04, each parked for 45 days. The body read retries too: the
    // timeout covers it, and a slow recursive tree can stall mid-stream.
    if (res.status >= 500) { await sleep(1500 * (attempt + 1)); continue; }
    if (!res.ok) return null;
    try { return await res.json(); } catch { await sleep(1500 * (attempt + 1)); continue; }
  }
  return null;
}

// --- the prover -------------------------------------------------------------

const THEME_RUNTIME = "@deepseek-ai/dsh-client-ui-theme";
// `_upstream/` is dsh's own stock sheet copied in for a local preview
// (as05104evergone-star/dsh-skin-haerin, 2026-09-29). It declares every token
// because it IS the token table, so it reads as the strongest override there
// is, and it sorts ahead of the skin's real sheet.
const SKIP_PATH = /(^|\/)(node_modules|dist|build|out|vendor|_?upstream|\.git|coverage|fixtures?)\//;
// The registry's own subject: dsh's design tokens. A sheet that overrides
// these is the only install path a pure-CSS skin has.
const DSW_TOKEN = /--dsw-[a-z0-9-]+/i;
// A declaration, not a mention: `--dsw-bg:` in a sheet, `"--dsw-bg":` in a
// token map, `--dsw-bg: ${x}` in a template literal. `var(--dsw-bg)` is not it.
// `'--dsw-bg':` too: a JS token map is written with single quotes as often as
// double, and until 2026-11-07 the regex held 30 such skins as install-only
// (forget6610/dsh-theme-clove passes a 33-key map to overrideTokens()).
const DSW_OVERRIDE = /--dsw-[a-z0-9-]+["']?\s*:/i;
// The same map written as entry tuples: `["--dsw-x", value]`, then applied
// with setProperty or joined into a sheet as `${token}: ${value}`. Neither
// form carries a literal `--dsw-x:`, so until 2026-11-16 the regex above held
// 5 such skins as install-only (MisakaChino/dsh-wallpaper-glass sets
// `[name, value]` pairs on body). A list of token NAMES is a consumer, not a
// map, so a second element that is itself a token name does not count; the
// lookahead skips whitespace itself, or `\s*` backtracks past it.
const DSW_TUPLE = /\[\s*(["'`])--dsw-[a-z0-9-]+\1\s*,(?!\s*["'`]--dsw-)/i;
// ThemeRuntime's token layer, called by its public name. A skin that builds
// its map at runtime (presets, a picker) declares no `--dsw-x:` anywhere, but
// pushing a layer onto the ThemeRuntime is a restyle by definition.
const THEME_OVERRIDE_CALL = /\btheme\??\.overrideTokens\s*\(/;
const SCRIPT_FILE = /\.(js|mjs|cjs|ts|tsx|jsx)$/i;
// `test-engine.mjs` is a test and matched none of this: no `tests/` segment,
// no `.test.` infix. It became the cited receipt for a real skin — the proof
// was an `assert.match(client, /--dsw-alias-label-primary:/)`, a claim ABOUT
// the code rather than the code. A registry that cites a test file is one step
// removed from the thing it is vouching for. `latest-theme.css` and
// `contest-ui.js` must not match, so the prefix form anchors on a separator.
// `check.mjs` is the same thing under another name (lildanger/dsh-skin-win2000,
// 2026-09-29): it loads client.js in a vm and asserts on it, and it tied with
// client.js on depth and length and won on tree order.
// `verify` is the third name for it (2026-09-30): `verify.mjs` inlined a copy
// of dsh's stock token table to test against, and `tools/verify-bundle.cjs`
// asserts that the built sheet contains an override. Both were admitted as
// the receipt, and neither is the thing a reader installs.
// `smoke` is the fourth (2026-10-05): wsj060618/dsh-skin-studio's `smoke.mjs`
// asserts `--dsw-alias-bg-base:rgba(...)` on the output. Same day, the filter
// turned out to guard scripts only: War-God0108/dsh-dt-bg was admitted on
// `test/theme-tokens.css`, a copy of dsh's stock table its tests render
// against, while the plugin itself only reads the tokens. Sheets and token
// maps go through it too now.
// The suffix form takes the same five words (2026-11-07): once a single-quoted
// key counted, AtlacherCoder/dsh-wallpaper was admitted on
// `tools/client-syntax-check.mjs`, whose hit is `/'--dsw-x':/g` in an assert.
// `probe` is the fifth, in both forms (2026-12-19): on 2026-12-08
// Mr-Y-LYB/liquid-glass-skin was admitted on `scripts/probe-claude-branch.mjs`,
// a development script the package does not ship, and was re-pointed by hand
// to its `lib/client.js`.
const TEST_FILE = /(^|\/)(tests?|__tests__|spec)\/|(^|\/)(test|spec|check|verify|smoke|probe)[-_.][^/]*$|[-_.](test|spec|check|verify|smoke|probe)\.[a-z]+$/i;
const STYLE_FILE = /\.(css|scss|less)$/i;
// Token skins ship as JSON override maps as often as stylesheets.
const TOKEN_JSON = /(theme|skin|token|palette|colou?rs?)[^/]*\.json$/i;
const IMAGE = /\.(png|jpe?g|webp|gif)$/i;
const SHOT = /(screenshot|preview|demo|showcase|hero)/i;

const parse = (t) => { if (!t) return null; try { return JSON.parse(t); } catch { return null; } };
// [section, name] pairs, not bare names: `evidence` is a receipt a reader
// follows to an exact key, and a skin peer-depends on the client packages it
// restyles far more often than it depends on them. Writing `#dependencies.X`
// for all three sections names a path that does not resolve in the file it
// points at. (Same bug, same fix, as awesome-dsh-plugins' triage.)
const DEP_SECTIONS = ["dependencies", "peerDependencies", "devDependencies"];
const depsOf = (p) => DEP_SECTIONS.flatMap(
  (section) => Object.keys(p?.[section] ?? {}).map((name) => [section, name]));

// dsh's install gate, the same port awesome-dsh-plugins' triage carries:
// `evaluatePluginCompatibility` in
// packages/boot/app-boot/src/plugin-compatibility.ts (0.1.7-rc.1 on,
// byte-identical at 0.2.0-rc.2), with the semver release the harness pins.
// Every `@deepseek-ai/dsh` or `@deepseek-ai/dsh-*` peer must satisfy the
// running version under includePrerelease, or `dsh plugin add` refuses the
// package before pnpm runs. A skin is installed the same way a plugin is, so
// the gate is the same. This file never had it: every listed `^0.1.x` range
// admitted 0.1.7-rc.2, so the gap was invisible until `latest` left 0.1.
// Measured 2026-09-30 off each listed row's package.json (twice, zero fetch
// failures): of 546 third-party rows, 505 have one and 173 declare dsh peers;
// 0.1.7-rc.2 refuses 14 of them, 0.2.0-rc.2 refuses 106. Those rows keep the
// version they were stamped with; this gate only stops a new stamp.
// Returns the refused peers, or null.
const HARNESS_DEP = /^@deepseek-ai\/dsh(-|$)/;
const WORKSPACE_RANGES = new Set(["workspace:^", "workspace:~", "workspace:*"]);

// From 0.2.1-alpha.4 (deepseek-harness 3de3a977e0) the gate reads an own
// `engines.dsh` first: when present, that range decides alone and the dsh peers
// are not read; a non-object `engines` or a non-string `engines.dsh` refuses
// the package; and unlike a peer, a `workspace:` engines range is unmet. The
// file is byte-identical from alpha.4 through 0.2.1-rc.2 (sha256 3aaddccc...).
// Older runtimes ignore `engines` entirely, so the rule follows the runtime the
// proof is stamped against, not the calendar. The refused record is keyed as
// dsh's own `requirements`: `engines.dsh`, or the peer names.
const ENGINES_SINCE = "0.2.1-alpha.4";

function peerRefusal(pkg, runtime = DSH_VERSION) {
  if (pkg && semver.gte(runtime, ENGINES_SINCE) && Object.hasOwn(pkg, "engines")) {
    const engines = pkg.engines;
    if (typeof engines !== "object" || engines === null || Array.isArray(engines)) return { engines };
    if (Object.hasOwn(engines, "dsh")) {
      const range = engines.dsh;
      if (typeof range === "string" && range.trim() !== ""
        && semver.satisfies(runtime, range, { includePrerelease: true })) return null;
      return { "engines.dsh": range };
    }
  }
  if (!pkg || !Object.hasOwn(pkg, "peerDependencies")) return null;
  const peers = pkg.peerDependencies;
  if (typeof peers !== "object" || peers === null || Array.isArray(peers)) return { peerDependencies: peers };
  const refused = {};
  for (const [name, range] of Object.entries(peers)) {
    if (typeof range !== "string") {
      refused[name] = range;
      continue;
    }
    if (!HARNESS_DEP.test(name)) continue;
    const requirement = WORKSPACE_RANGES.has(range) ? runtime : range;
    if (requirement.trim() === "" || !semver.satisfies(runtime, requirement, { includePrerelease: true })) {
      refused[name] = range;
    }
  }
  return Object.keys(refused).length ? refused : null;
}

// From 0.2.2-alpha.2 a bundle may declare `dsh.bundle.platforms`; absent means
// every host. `assertBundlePlatform` in packages/boot/app-boot/src/
// bundle-platform.ts is ported here, as awesome-dsh-plugins' triage ports it.
// A valid list that leaves the host out installs and stays inactive on that
// host only, so it is admitted: this registry stamps a dsh version, not a
// host. A malformed list -- not an array, empty, or a name the runtime does
// not know, such as "windows" -- fails on every host, which is a refusal.
// From 0.2.2-rc.2 (216b1db29e, byte-identical through rc.5) `wsl` is a known
// name too. Ported 2026-12-08, when the first listed row declared a list
// (yu502950715yang/dsh-use-wallpaper, `["win32"]`, valid).
const PLATFORMS_SINCE = "0.2.2-alpha.2";
const WSL_SINCE = "0.2.2-rc.2";
const NODE_PLATFORMS = ["aix", "android", "darwin", "freebsd", "haiku", "linux", "openbsd", "sunos", "win32", "cygwin", "netbsd"];

function platformRefusal(pkg, runtime = DSH_VERSION) {
  const platforms = pkg?.dsh?.bundle?.platforms;
  if (platforms === undefined || semver.lt(runtime, PLATFORMS_SINCE)) return null;
  const known = (p) => NODE_PLATFORMS.includes(p) || (p === "wsl" && semver.gte(runtime, WSL_SINCE));
  const valid = Array.isArray(platforms) && platforms.length > 0
    && platforms.every((p) => typeof p === "string" && known(p));
  return valid ? null : { "dsh.bundle.platforms": platforms };
}

// Everything dsh at `runtime` refuses this package for, or null.
const installRefusal = (pkg, runtime = DSH_VERSION) => peerRefusal(pkg, runtime) ?? platformRefusal(pkg, runtime);

// The rejection names the file and the field, because the author is the one
// person who can fix it, and the fix is one range.
const refusalReason = (evidence, refused) => Object.hasOwn(refused, "dsh.bundle.platforms")
  ? `dsh ${DSH_VERSION} refuses to activate it on any host: ${evidence.replace(/#.*/, "")} `
    + `${JSON.stringify(refused)} is not a nonempty list of Node platform names or wsl `
    + "(packages/boot/app-boot/src/bundle-platform.ts)"
  : `dsh ${DSH_VERSION} refuses to install it: ${evidence.replace(/#.*/, "")} `
  + `${Object.keys(refused).some((k) => k.startsWith("engines")) ? "" : "peerDependencies "}`
  + `${JSON.stringify(refused)} exclude ${DSH_VERSION} `
  + "(packages/boot/app-boot/src/plugin-compatibility.ts)";

// A package.json proves a restyle path when it names the ThemeRuntime, or
// declares a dsh bundle at all — the repo already passed the name gate, so a
// bundle here is a bundle that calls itself a skin.
//
// Every proof it returns carries `refused` when dsh at DSH_VERSION would
// refuse this very package. The path is still real, so the proof stands; what
// the caller may not do is stamp DSH_VERSION on it.
function proveFromPackage(pkg, path) {
  if (!pkg) return null;
  const refused = installRefusal(pkg) ?? undefined;
  const proof = proveFromPackageFields(pkg, path);
  return proof ? { ...proof, refused } : null;
}

function proveFromPackageFields(pkg, path) {
  const deps = depsOf(pkg);
  const sectionOf = (name) => (deps.find(([, d]) => d === name) || [])[0];
  const names = deps.map(([, d]) => d);
  // Depending on the ThemeRuntime is the strongest proof a skin can carry:
  // registering with it means overriding same-named alias variables, which is
  // exactly what the `tokens` shelf holds. It does not make the repo a
  // runtime — `kind: runtime` belongs to the first-party extension point
  // alone, and that entry is already listed.
  if (names.includes(THEME_RUNTIME)) {
    return {
      evidence: `${path}#${sectionOf(THEME_RUNTIME)}.${THEME_RUNTIME}`,
      why: "registers with ThemeRuntime",
      tokens: true,
    };
  }
  // Injecting the ThemeRuntime is the same proof by a different door: a client
  // manifest that names it is asking dsh to hand it the token layer.
  if (pkg.dsh?.client?.inject?.includes?.(THEME_RUNTIME)) {
    return { evidence: `${path}#dsh.client.inject.${THEME_RUNTIME}`, why: "injects ThemeRuntime", tokens: true };
  }
  // Everything below proves the repo installs into dsh. That is an install
  // path, not a restyle path -- `install: true` says so, and decide() will not
  // admit on it alone.
  if (pkg.dsh?.bundle) return { evidence: `${path}#dsh.bundle`, why: "dsh.bundle manifest", install: true };
  if (pkg.dsh) return { evidence: `${path}#dsh.${Object.keys(pkg.dsh).join("+")}`, why: "dsh manifest", install: true };
  const ds = deps.filter(([, d]) => d.startsWith("@deepseek-ai/"));
  if (ds.length) {
    const [section, name] = ds[0];
    return { evidence: `${path}#${section}.${name}`, why: `depends on ${name}`, install: true };
  }
  return null;
}

function ledeFromReadme(text) {
  if (!text) return null;
  const body = text.slice(0, 8000)
    .replace(/<!--[\s\S]*?-->/g, "").replace(/```[\s\S]*?```/g, "").replace(/<[^>]+>/g, " ");
  const lines = body.split(/\r?\n/);
  // A line that starts a new block, so it cannot continue the paragraph above.
  const BLOCK = /^([#>|]|[-*+]\s|\d+[.)]\s|!\[|[-*_]{3,}$)/;
  const CJK_END = /[\u3000-\u9fff\uff00-\uffef]$/;
  const CJK_START = /^[\u3000-\u9fff\uff00-\uffef]/;
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].trim();
    if (!line) continue;
    if (/^#{1,6}\s/.test(line)) continue;
    if (/^[-*_]{3,}$/.test(line)) continue;
    if (/^[[!|>]/.test(line) && !/[.。！!？?]/.test(line)) continue;
    // The lede is the paragraph, not its first line: a README hard-wrapped at
    // ~90 columns published g2025942049-glitch/dsh-rhine-skin as "A terminal
    // skin for the DeepSeek Harness Web GUI, built on" (2026-09-29). Chinese
    // lines join without a space.
    while (i + 1 < lines.length && lines[i + 1].trim() && !BLOCK.test(lines[i + 1].trim())) {
      const next = lines[++i].trim();
      line += CJK_END.test(line) && CJK_START.test(next) ? next : ` ${next}`;
    }
    line = line.replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[*_`]+/g, "").replace(/\s+/g, " ").trim();
    if (line.length >= 20) return line;
  }
  return null;
}

async function proveRoot(repo) {
  const [pkgText, readme] = await Promise.all([raw(repo, "package.json"), raw(repo, "README.md")]);
  const pkg = parse(pkgText);
  const facts = {
    hasPkg: !!pkg,
    pkgDesc: pkg?.description ?? null,
    readmeLede: ledeFromReadme(readme),
    // A README that names the tokens is a hint, never a proof: the file that
    // carries them still has to exist.
    readmeMentionsTokens: readme ? DSW_TOKEN.test(readme) : false,
    empty: !pkg && !readme,
  };
  // A skin proven by a sheet deeper in the tree is still installed as the
  // root package, so the root's peers are the ones dsh's gate reads.
  return { proof: proveFromPackage(pkg, "package.json"), facts, refused: installRefusal(pkg) ?? undefined };
}

// One tree call, then free reads of whatever it points at.
async function proveDeep(repo) {
  const tree = await gh(`/repos/${repo}/git/trees/HEAD?recursive=1`);
  if (tree?.__missing) return { proof: null, facts: { tree: "gone" } };
  if (!tree || !Array.isArray(tree.tree)) return { proof: null, facts: { tree: "unreadable" } };
  const paths = tree.tree.filter((n) => n.type === "blob").map((n) => n.path).filter((p) => !SKIP_PATH.test(p));

  // A screenshot the author took of their own running UI. Copying it is the
  // same rule as copying a description: the author's material, not ours.
  const preview = paths.filter((p) => IMAGE.test(p) && SHOT.test(p))
    .sort((a, b) => a.split("/").length - b.split("/").length || a.length - b.length)[0] ?? null;
  const facts = { tree: paths.length, preview };

  // An install path in a nested package.json does not end the search either.
  // It used to: aklnaaw/dsh-claude-theme was held from 2026-09-17 on
  // `brand-plugin/package.json#dsh.bundle` while `claude/skin.css`, three
  // directories over, declares 278 tokens. Keep the first one as the fallback.
  let installOnly = null;
  for (const p of paths.filter((x) => x.endsWith("package.json") && x !== "package.json").slice(0, 15)) {
    const proof = proveFromPackage(parse(await raw(repo, p)), p);
    if (proof && !proof.install) return { proof: { ...proof, path: dirname(p) }, facts };
    if (proof && !installOnly) installOnly = { ...proof, path: dirname(p) };
  }

  const sheets = paths.filter((p) => STYLE_FILE.test(p) && !TEST_FILE.test(p)).slice(0, 8);
  for (const p of sheets) {
    const text = await raw(repo, p);
    if (text && DSW_OVERRIDE.test(text)) return { proof: { evidence: `${p}#--dsw-tokens`, why: "dsw token override", tokens: true }, facts };
  }

  for (const p of paths.filter((x) => TOKEN_JSON.test(x) && !TEST_FILE.test(x)).slice(0, 6)) {
    const text = await raw(repo, p);
    if (text && DSW_OVERRIDE.test(text)) return { proof: { evidence: `${p}#--dsw-tokens`, why: "dsw token map", tokens: true }, facts };
  }

  // A sheet written from a script is still a sheet. Smallest files first: a
  // skin's client.js is short and its bundle, if committed, is not.
  const scripts = paths.filter((p) => SCRIPT_FILE.test(p) && !TEST_FILE.test(p))
    .sort((a, b) => a.split("/").length - b.split("/").length || a.length - b.length).slice(0, 8);
  // A declaration anywhere in the lane outranks a bare call, so a receipt
  // already written as `#--dsw-tokens` keeps that key.
  let caller = null;
  for (const p of scripts) {
    const text = await raw(repo, p);
    if (text && (DSW_OVERRIDE.test(text) || DSW_TUPLE.test(text))) return { proof: { evidence: `${p}#--dsw-tokens`, why: "dsw token override (css-in-js)", tokens: true }, facts };
    if (!caller && text && THEME_OVERRIDE_CALL.test(text)) caller = p;
  }
  if (caller) return { proof: { evidence: `${caller}#theme.overrideTokens`, why: "pushes a ThemeRuntime token layer", tokens: true }, facts };

  return { proof: installOnly, facts };
}

const NO_PATH = "no restyle path proven: no ThemeRuntime dependency, no dsh manifest, no --dsw-* override in any sheet";

// `says` is everything the repo says about itself that we have at this point:
// its name plus whatever description the discovery lane carried. Empty for
// --prove, where the row is already listed and the gate is not the question.
async function decide(repo, says = null) {
  const root = await proveRoot(repo);
  // A proof from a nested package.json names its own package; any other proof
  // is installed as the root package, whose peers dsh's gate reads.
  const gated = (proof) => ({ ...proof, refused: proof.path ? proof.refused : root.refused });
  if (root.proof && !root.proof.install) return { repo, verdict: "accept", ...gated(root.proof), facts: root.facts };

  const deep = await proveDeep(repo);
  const facts = { ...root.facts, ...deep.facts };
  // A --dsw-* override or the ThemeRuntime found deeper in the tree outranks
  // whatever install path the root package.json carried.
  if (deep.proof && !deep.proof.install) return { repo, verdict: "accept", ...gated(deep.proof), facts };

  // An install path with no restyle signal anywhere in the tree. A human
  // decides -- except under --prove, where the row is already listed and the
  // question is whether its receipt still holds, not whether it is a skin.
  if (root.proof || deep.proof) {
    const proof = root.proof ?? deep.proof;
    if (says === null) return { repo, verdict: "accept", ...gated(proof), facts };
    return {
      repo,
      verdict: "review",
      reason: `installs into dsh (${proof.evidence}) but nothing in the tree restyles it`,
      facts,
    };
  }
  if (facts.tree === "gone") return { repo, verdict: "reject", reason: "repo gone (404) at triage time", recheck: true, facts };
  if (facts.tree === "unreadable") return { repo, verdict: "reject", reason: "repo tree unreadable at triage time", recheck: true, facts };

  // A repo that documents the tokens but ships none is mid-build, not a lie.
  // That is a fact about today, so it gets a recheck date, not a verdict.
  if (facts.readmeMentionsTokens) {
    return { repo, verdict: "review", reason: "README names --dsw-* tokens but no sheet in the tree carries them", facts };
  }
  if (facts.empty) return { repo, verdict: "reject", reason: "empty repo: no package.json, no README", recheck: true, facts };
  return { repo, verdict: "reject", reason: NO_PATH, recheck: true, facts };
}

// --- entry construction -----------------------------------------------------

const STAR_BEG = /[【\[(]\s*(求[⭐★*]+|求star|please\s*star|star\s*me|点个?[⭐★]|欢迎star)\s*[】\])]/gi;
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{2B00}-\u{2BFF}]/gu;
const MOJIBAKE = /\?{4,}|�/;

function cleanDescription(input) {
  if (!input) return null;
  let s = String(input).replace(/\r?\n/g, " ").replace(STAR_BEG, " ").replace(EMOJI, " ")
    .replace(/\s+/g, " ").replace(/^[\s|·•\-—:：,，.。]+/, "").trim();
  if (MOJIBAKE.test(s)) return null;
  if (s.length < 8) return null;
  if (s.length > 320) {
    const cut = s.slice(0, 320);
    // A clause boundary first. A bare space sat in this same max() and is
    // nearly always the latest match, so the clause separators never won and
    // a row ended "...rotates every 35 minutes), and a" (2026-09-29).
    const clause = Math.max(cut.lastIndexOf("; "), cut.lastIndexOf("。"), cut.lastIndexOf("，"), cut.lastIndexOf(", "), cut.lastIndexOf(" · "), cut.lastIndexOf(" — "));
    const at = clause > 200 ? clause : cut.lastIndexOf(" ");
    // And say it was cut, unless the cut ends a sentence: the ellipsis is the
    // difference between a short description and a broken one.
    const head = at > 200 ? cut.slice(0, cut[at] === "。" ? at + 1 : at) : cut.slice(0, 317);
    s = head.replace(/[\s,;·、，—]+$/, "");
    if (!/[.!?。！？]$/.test(s)) s = `${s}…`;
  }
  return s;
}

const COMPANION = /\b(pet|companion|buddy|mascot|widget|desktop.?pet|live2d)\b|宠物|挂件|桌宠|看板娘/i;
const FUN = /\b(meme|joke|prank|april.?fool|troll|cursed|silly)\b|整活|搞笑|沙雕|恶搞/i;

// The public shelf, derived from what the author already said. `tokens` is the
// one that is not a guess: it means the proof itself was a --dsw-* override.
function categoryFor(text, proof) {
  if (COMPANION.test(text)) return "companion";
  if (FUN.test(text)) return "fun";
  if (proof.tokens) return "tokens";
  return "skin";
}

// `taken` holds page slugs, not lowercased names: dshthemes gives every theme
// /t/<slug>/, and `a_b` and `a-b` are one page there. validate.mjs checks the
// same key.
const pageSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function nameFor(repo, taken) {
  const [owner, base] = repo.split("/");
  const stem = base.replace(/\.git$/, "").slice(0, 64);
  if (!taken.has(pageSlug(stem))) { taken.add(pageSlug(stem)); return stem; }
  const suffix = owner.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 8) || "x";
  let candidate = `${stem.slice(0, 63 - suffix.length)}-${suffix}`;
  let n = 2;
  while (taken.has(pageSlug(candidate))) candidate = `${stem.slice(0, 60 - suffix.length)}-${suffix}-${n++}`;
  taken.add(pageSlug(candidate));
  return candidate;
}

// A candidate can be a listed theme under its new name. discover.mjs only
// knows the renames scripts/renames.mjs has already recorded, and nothing runs
// that between a rename and the next sweep: on 2026-09-30 this admitted
// ReLuckyLucy/dsh-Rhine-Lab-theme beside its own old row. GitHub follows a
// rename on the old slug, so ask each listed row from the same owner where it
// lives now. A transfer to a new owner is not caught here; renames.mjs is.
async function listedUnderOldName(repo) {
  const owner = repo.split("/")[0].toLowerCase();
  for (const t of registry.themes) {
    if (t.repo.split("/")[0].toLowerCase() !== owner || t.repo.toLowerCase() === repo.toLowerCase()) continue;
    const r = await gh(`/repos/${t.repo}`);
    if (r?.full_name?.toLowerCase() === repo.toLowerCase()) return t;
  }
  return null;
}

// Key order matches the existing file so a diff shows what changed.
const ORDER = ["name", "repo", "path", "npm", "official", "kind", "category", "status", "evidence",
  "added", "lastVerified", "verifiedAgainst", "description", "license", "notes", "preview", "previewCss", "install", "gist"];
const ordered = (o) => Object.fromEntries(ORDER.filter((k) => o[k] !== undefined && o[k] !== null).map((k) => [k, o[k]]));


// --- pool --------------------------------------------------------------------

async function pooled(items, worker, label) {
  const results = [];
  const queue = [...items];
  let done = 0;
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) {
      results.push(await worker(queue.shift()));
      if (++done % 25 === 0) console.error(`triage: ${label} ${done}/${items.length} (api ${apiCalls})`);
    }
  }));
  return results;
}

// --- run --------------------------------------------------------------------

const registry = read("data/themes.json");
const queue = read("data/candidates.json");
const ledger = read("data/rejected.json");

const listed = new Set(registry.themes.map((t) => t.repo.toLowerCase()));
const takenNames = new Set(registry.themes.map((t) => pageSlug(t.name)));
const rejectedBy = new Map(ledger.rejected.map((r) => [r.repo.toLowerCase(), r]));

// --- mode: --prove ----------------------------------------------------------

// 193 of the 224 listed themes say `status: verified` and nothing in this repo
// has ever checked one. That is the same unfalsifiable badge every other
// directory in this ecosystem prints. This turns the claim into a citation,
// or removes it.

if (PROVE) {
  const targets = registry.themes
    .filter((t) => !t.official)
    .filter((t) => !EVIDENCE_FILTER || (t.evidence ?? "").includes(EVIDENCE_FILTER))
    .slice(0, LIMIT);
  console.error(`triage: proving ${targets.length} listed themes (skipping ${registry.themes.length - targets.length} first-party/limited)`);
  const results = await pooled(targets, async (t) => {
    // An entry with a `path` names its own subdirectory: prove that, not the
    // repo root, or a monorepo's root package.json answers for all of them.
    if (t.path) {
      const proof = proveFromPackage(parse(await raw(t.repo, `${t.path}/package.json`)), `${t.path}/package.json`);
      if (proof) return { entry: t, verdict: "accept", ...proof };
    }
    return { entry: t, ...(await decide(t.repo)) };
  }, "prove");

  const proven = results.filter((r) => r.verdict === "accept");
  const gone = results.filter((r) => r.facts?.tree === "gone");
  const refusedNow = proven.filter((r) => r.refused);
  console.error(`triage: proven ${proven.length}, unproven ${results.length - proven.length} of ${results.length}`);
  if (refusedNow.length) {
    console.error(`triage: ${refusedNow.length} proven row(s) carry dsh peers ${DSH_VERSION} refuses; their verifiedAgainst is left as it was`);
  }
  if (gone.length) {
    console.error(`triage: ${gone.length} listed repo(s) now 404 - confirm on a second run before removing:`);
    for (const g of gone) console.error(`  - ${g.entry.repo} (${g.entry.name})`);
  }

  const byName = new Map(results.map((r) => [r.entry.name, r]));
  let leftAsIs = 0;
  for (const t of registry.themes) {
    const r = byName.get(t.name);
    if (!r) continue;
    // Another file may prove a different theme than the one that went unread,
    // so a changed receipt waits as well as a lost one.
    if (unread.has(t.repo.toLowerCase()) && (r.verdict !== "accept" || r.evidence !== t.evidence)) {
      leftAsIs += 1;
      continue;
    }
    if (r.verdict === "accept") {
      t.evidence = r.evidence;
      t.status = "verified";
      // The file still proves a restyle path, but dsh at this version would
      // refuse the package; stamping the version would say it installs.
      if (!r.refused) {
        t.lastVerified = TODAY;
        t.verifiedAgainst = DSH_VERSION;
      }
    } else {
      // Never delete a row on a machine's say-so - an unreadable tree and a
      // dead project look identical from here. Drop the claim, keep the row.
      delete t.evidence;
      t.status = "unverified";
    }
  }

  if (leftAsIs) console.error(`triage: ${leftAsIs} row(s) left as they were: GitHub would not serve a file they rest on; prove them again`);

  if (REPORT) {
    writeFileSync(REPORT, `${JSON.stringify(results.map((r) => ({
      repo: r.entry.repo, name: r.entry.name, verdict: r.verdict, evidence: r.evidence ?? null, reason: r.reason ?? null,
      refused: r.refused ?? null,
    })), null, 2)}\n`);
  }
  if (DRY) { console.error("triage: --dry-run, nothing written"); process.exit(0); }
  write("data/themes.json", { ...registry, updated: TODAY, themes: registry.themes.map(ordered) });
  console.error(`triage: rewrote data/themes.json with evidence on ${proven.length} entries`);
  process.exit(0);
}

// --- mode: drain the queue --------------------------------------------------

const byHand = queue.candidates.filter((c) => typeof c.hold === "string" && c.hold.trim());
const pending = queue.candidates.filter((c) => !listed.has(c.repo.toLowerCase()) && !byHand.includes(c)).slice(0, LIMIT);
console.error(`triage: ${pending.length} candidate(s) to decide${byHand.length ? `, ${byHand.length} held by hand and left alone` : ""}`);

const admitted = [];
const rejects = [];
const held = [];
const trace = [];
let refusedByPeers = 0;

for (const [i, c] of pending.entries()) {
  if (i && i % 25 === 0) console.error(`triage: decide ${i}/${pending.length} (api ${apiCalls})`);
  const d = await decide(c.repo, `${c.description ?? ""}`);
  trace.push(d);
  if (unread.has(c.repo.toLowerCase())) {
    held.push({ ...c, note: "GitHub would not serve one of its files; the next pass decides" });
    continue;
  }

  // A real skin that dsh at DSH_VERSION would refuse to install is not
  // listable against DSH_VERSION. It is a fact about one range, so it gets a
  // recheck date: widen the range and the next sweep admits it.
  if (d.verdict === "accept" && d.refused) {
    // The manifest the gate read, not the receipt: a sheet or script proof is
    // gated on the root package.json (see `gated` in decide()).
    const manifest = d.path ? `${d.path}/package.json` : "package.json";
    Object.assign(d, { verdict: "reject", reason: refusalReason(manifest, d.refused), recheck: true });
    refusedByPeers += 1;
  }

  if (d.verdict === "reject") {
    rejects.push({
      repo: c.repo,
      reason: d.reason,
      date: TODAY,
      // A judgment is permanent; a fact about the day you looked is not.
      // Every rejection this script writes is the second kind.
      ...(d.recheck ? { recheckAfter: addDays(TODAY, 45) } : {}),
    });
    continue;
  }
  if (d.verdict === "review") { held.push({ ...c, note: d.reason }); continue; }

  const moved = await listedUnderOldName(c.repo);
  if (moved) { held.push({ ...c, note: `already listed as ${moved.name} (${moved.repo}), renamed; run scripts/renames.mjs` }); continue; }

  const description = cleanDescription(d.facts?.pkgDesc) ?? cleanDescription(c.description) ?? cleanDescription(d.facts?.readmeLede);
  if (!description) { held.push({ ...c, note: "restyle path proven, but no usable description upstream" }); continue; }

  const preview = d.facts?.preview
    ? `https://raw.githubusercontent.com/${c.repo}/HEAD/${d.facts.preview}`
    : undefined;

  admitted.push(ordered({
    name: nameFor(c.repo, takenNames),
    repo: c.repo,
    path: d.path,
    official: false,
    kind: "skin",
    category: categoryFor(`${c.repo} ${description}`, d),
    status: "verified",
    evidence: d.evidence,
    added: TODAY,
    lastVerified: TODAY,
    verifiedAgainst: DSH_VERSION,
    description,
    preview,
  }));
}

console.error(`triage: ${admitted.length} admitted, ${rejects.length} rejected (${refusedByPeers} by dsh ${DSH_VERSION}'s peer gate), ${held.length} held for review (api ${apiCalls})`);

if (REPORT) {
  writeFileSync(REPORT, `${JSON.stringify({ admitted, rejects, held, trace }, null, 2)}\n`);
  console.error(`triage: wrote ${REPORT}`);
}
if (DRY) { console.error("triage: --dry-run, nothing written"); process.exit(0); }

if (admitted.length) {
  registry.themes = [...registry.themes, ...admitted].sort((a, b) => a.name.localeCompare(b.name));
  registry.updated = TODAY;
  write("data/themes.json", registry);
}
// Admitted, so a rejection on file for the same repo has been overturned. An
// expired `recheckAfter` re-queues the repo, and the plugins registry learned
// on 2026-08-25 that admitting it leaves the old row behind and `validate`
// finds the repo in both files. This prover hit the same thing on 2026-10-05:
// wangkaxds/dsh-aurora-wallpaper, rejected 2026-08-18, proves a sheet today.
const overturned = admitted.filter((a) => rejectedBy.delete(a.repo.toLowerCase()));
if (overturned.length) console.error(`triage: ${overturned.length} rejection(s) overturned`);
if (rejects.length || overturned.length) {
  for (const r of rejects) rejectedBy.set(r.repo.toLowerCase(), r);
  ledger.rejected = [...rejectedBy.values()].sort((a, b) => a.repo.localeCompare(b.repo));
  // Hand-kept until 2026-11-07, and stale after every triage that wrote here.
  ledger.count = ledger.rejected.length;
  ledger.updated = TODAY;
  write("data/rejected.json", ledger);
}
const decided = new Set([...admitted.map((a) => a.repo.toLowerCase()), ...rejects.map((r) => r.repo.toLowerCase())]);
const remaining = queue.candidates.filter((c) => !decided.has(c.repo.toLowerCase()) && !listed.has(c.repo.toLowerCase()));
const heldNotes = new Map(held.map((h) => [h.repo.toLowerCase(), h.note]));
queue.candidates = remaining.map((c) => (heldNotes.has(c.repo.toLowerCase()) ? { ...c, note: heldNotes.get(c.repo.toLowerCase()) } : c));
queue.updated = TODAY;
write("data/candidates.json", queue);

console.error(`triage: registry ${registry.themes.length - admitted.length} -> ${registry.themes.length}`);

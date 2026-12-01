---
name: generate-blog
description: >-
  Generate new MDX blog posts from note folders in the .genblog directory, written in
  the Tech Appetite voice. Use when the user asks to generate blog posts, write up
  .genblog drafts, or invokes /generate-blog. Scans .genblog for pending folders,
  drafts frontmatter + body from each post.txt, copies referenced images, and (after
  approval) writes the post under data/blog/<year>/ and marks the source folder [done].
---

# Generate Blog

Turn rough note folders under `.genblog/` into finished, publishable MDX posts under
`data/blog/`, written to sound like the existing Tech Appetite catalog.

## When to use

The user wants to generate one or more blog posts from their staged notes. Trigger
phrases: "generate blog", "generate my blog posts", "write up the .genblog drafts",
or the `/generate-blog` command.

---

## Voice & Tone DNA (Tech Appetite)

Match this voice. It was distilled from the existing posts in `data/blog`.

- **Perspective:** First-person practitioner, often plural ("we", "our authoring team",
  "my TEST environment"). You write as someone who hit the problem in real
  production/client work — not a detached documentarian. Confident and opinionated, but
  humble: expose your reasoning ("My instincts were telling me…") and don't pretend the
  path was clean.
- **Structure:**
  - Short context-setting intro explaining *what* the feature/area is and *why* it
    matters before diving in.
  - **Every post** gets a `<TLDR>` callout near the top (see **TLDR** below).
    Troubleshooting posts also end with a bold **In Summary** / italic recap.
  - Descriptive `##`/`###` headings following a narrative arc — *The Issue →
    investigation → The Fix* for troubleshooting; *Prerequisites → numbered steps* for
    recipes/tutorials.
  - Series posts cross-link via an **Up Next** section.
- **The signature move (troubleshooting):** Detective walk-through — symptom → evidence
  (HAR traces, Network tab, stack traces, App Insights, log streams) → hypothesis → root
  cause → fix. Show the diagnostic *journey*, not just the answer.
- **Technical specificity:** Concrete artifacts everywhere — exact file paths, item
  GUIDs, endpoints, config variable names, language-tagged code fences. Code snippets
  carry inline annotations pointing at the actual change (`// BUGFIX:`,
  `// variantswitcher.js - line 121`). Link inline to official Sitecore/vendor docs and
  GitHub.
- **Personality (keep subtle):** A light dry aside or two is welcome ("Not very
  backwards compatible are we"), but **do not auto-insert GIFs or force jokes** — the
  user adds humor themselves. No gratuitous emoji.
- **Pacing:** Concise, low-filler. Use "Let's…" to bring the reader along. Present tense
  for instructions, past tense for the story of what happened.
- **Lead with the real subject and a real verb.** Don't open a sentence with an empty
  label that the rest of the sentence has to explain: "The session not to miss was…",
  "The part I liked most is…", "The big announcement was…", "The proof point came
  from…", "X is where Y comes in", "The line that sums it up: …". Name who did what:
  "Sitecore announced an MVP access program", "IFS took its citation rate from under
  50% to over 75%". If something matters, the facts show it; don't announce that it
  matters first. Use a colon only to introduce a list or code, not as a drumroll before
  the point.
- **No filler.** Every paragraph must support the technical solution. Cut marketing
  fluff, restated headings, and generic "in today's fast-paced world" intros.

### TLDR (required on every post)

Every post has a TLDR built with the `TLDR` component (`components/jsx/tldr.jsx`), not
a `>` blockquote. It renders a gold-bordered callout with a "TL;DR" badge.

- **Placement:** right after the short intro paragraph(s), before the first `##`
  heading (and before any "Verified on…" line).
- **Content:** 3–5 sentences that get straight to the point: the problem, the fix, and
  the one caveat or trap worth knowing. A reader who stops here should know what broke
  and what to do about it.
- **Plain language first.** Describe what things *do*, not their internals. Use inline
  code only for the few names a reader needs to recognize or search for (the key API,
  component, or setting): usually 1–3 code spans, never a sentence that's mostly code.
  Leave config values, conditions, and secondary names for the body.
- **Emphasis:** optionally bold the single key takeaway with `**…**`. It renders with a
  gold highlighter stroke, so use it once at most.
- **No "TLDR:" prefix** (the badge already says it). Quotes and italics are off by
  default; only pass `quotes` / `italic` if the notes ask for them.
- **MDX syntax:** import it after the frontmatter with the other imports, and keep a
  blank line after the closing tag. Write a single paragraph inline:

  ```mdx
  import TLDR from '@/components/jsx/tldr'

  Intro paragraph…

  <TLDR>The problem in one sentence. The fix, with the `keyApiName` that matters. **The
  one thing to remember.** The caveat.</TLDR>

  ## First heading
  ```

  For multiple paragraphs, put the content on its own lines with blank lines inside the
  tags. Don't use raw `{`, `}` or `<` in TLDR text outside code spans.

---

## Workflow

### 1. Scan `.genblog/`

List the **direct child folders** of `.genblog/`. A folder is **pending** if its name
does **not** contain the literal substring `[done]` or `[hold]`. Process **every** pending folder in
this run.

If there are no pending folders, say so and stop.

### 2. For each pending folder, read inputs

Each folder contains:
- **`post.txt`** — the author's notes: what to write about, optional date suggestion,
- **`context.md`** — usually this file is generated from AI to provide additional information when necessary, such as project code or other artifact references.
- **Image files** (`.png`, `.jpg`, `.gif`, etc.) referenced by the notes.

Read `post.txt` in full. Note every `insert "..."` reference and confirm the file
exists in the folder.

### 3. Decide on research

- If the notes give enough information to write the post **and** explicitly ask you not
  to research (e.g. "don't research", "no external research"), then **do not** research —
  write only from the notes.
- Otherwise you may do light web research to fill gaps (verify product behavior, link
  official docs). Keep it minimal and only where it strengthens the technical solution.

### 4. Draft the frontmatter

Build YAML frontmatter following the `Blog` schema (`contentlayer.config.ts`):

```yaml
---
title: '<suggested title>'
date: '<YYYY-MM-DD>'
summary: '<suggested 1–3 sentence summary>'
tags: ['<tag1>', '<tag2>']   # auto-suggest, MAX 5
draft: false                 # ALWAYS false
images: ['<thumbnail path>']
authors: ['default']
---
```

Rules:
- **title** — suggest a specific, descriptive title (your titles often name the symptom,
  e.g. "The Case of the Empty Rendering Variant Switcher Label…").
- **date** — if `post.txt` suggests a date, use it. Otherwise use **today's current date**
  (year + day) in `YYYY-MM-DD` format. Determine the real current date at runtime.
- **summary** — suggest a concise summary describing the problem/outcome.
- **tags** — auto-suggest from content; **never more than 5**. Reuse existing catalog
  tags where they fit (e.g. `Sitecore`, `Sitecore SXA`, `Sitecore JSS`, `Next.js`,
  `Sitecore AI`, `Module Federation`).
- **draft** — always `false`.
- **images** — the main thumbnail. If `post.txt` specifies a main/thumbnail image, use it
  (copy it into `public/static/images/blog-thumbnails/`). If none is specified, default to
  `/static/images/blog-thumbnails/500x300_SitecoreAI.png`.
- **authors** — `['default']` unless notes say otherwise.
- **layout** — omit (defaults to `PostLayout`). Only set `layout: 'PostBanner'` if the
  post is built around a large hero/banner image.

### 5. Plan images

Derive the **post slug** from the finalized title (lowercase, hyphenated, punctuation
stripped). The slug is also the `.mdx` filename.

For each `insert "filename.ext"` in `post.txt`:
- Copy the file from `.genblog/<folder>/filename.ext` to
  `public/static/images/blog-content-images/<slug>/filename.ext` (create the per-post
  subfolder).
- Replace the `insert "..."` line in the body with Markdown image syntax and a
  **descriptive alt text** drawn from the surrounding context:
  `![<descriptive alt>](/static/images/blog-content-images/<slug>/filename.ext)`

A specified main thumbnail goes to `blog-thumbnails/` instead (see step 4). Images in the
folder that are never referenced: mention them but do not insert.

### 6. Optimize copied images

After copying, optimize each raster image **in place** so the repo isn't carrying
oversized screenshots. (Next.js still optimizes at serve time via `next/image`; this is
about keeping the committed originals reasonable.) Use **`sharp`** — already in
`node_modules` (v0.33.x, bundled by Next.js), no install needed.

Rules:
- **Resize:** downscale any image wider than **1600px** to 1600px width, preserving
  aspect ratio. Never upscale smaller images.
- **Recompress in the same format and filename** so the Markdown references stay valid:
  - PNG → `{ compressionLevel: 9, quality: 80, palette: true }`
  - JPEG → `{ quality: 80, mozjpeg: true }`
  - WebP → `{ quality: 80 }`
- **Skip** `.gif` (preserve animation) and `.svg` (vector — don't rasterize).
- Only overwrite when the result is actually smaller; otherwise keep the original.

Reusable command (Node runs from Git Bash or PowerShell):

```bash
node -e '
const sharp = require("sharp"), fs = require("fs"), path = require("path");
const MAX = 1600;
(async () => {
  for (const f of process.argv.slice(1)) {
    const ext = path.extname(f).toLowerCase();
    if (ext === ".gif" || ext === ".svg") { console.log(f, "skipped"); continue; }
    const before = fs.statSync(f).size;
    let img = sharp(f);
    const { width } = await img.metadata();
    if (width > MAX) img = img.resize({ width: MAX, withoutEnlargement: true });
    if (ext === ".png") img = img.png({ compressionLevel: 9, quality: 80, palette: true });
    else if (ext === ".jpg" || ext === ".jpeg") img = img.jpeg({ quality: 80, mozjpeg: true });
    else if (ext === ".webp") img = img.webp({ quality: 80 });
    const buf = await img.toBuffer();
    if (buf.length < before) { fs.writeFileSync(f, buf); console.log(f, (before/1024|0)+"KB ->", (buf.length/1024|0)+"KB"); }
    else console.log(f, "kept", (before/1024|0)+"KB");
  }
})();
' "<path/to/img1>" "<path/to/img2>"
```

Report the before → after sizes in the per-folder summary.

### 7. Suggest custom JSX components (optional)

Existing reusable components live in `components/jsx/` (e.g. `tldr` (always used, see
**TLDR** above), `iframe-responsive`, `video-responsive`, `github-repo-card`,
`blockquote`, `azure-network-access-table`). If the post would
benefit from one that doesn't exist yet (e.g. an embedded responsive video, a comparison
table), **propose** creating it during the confirmation step. To use one in MDX, add an
import after the frontmatter, e.g.:

```mdx
import IFrameResponsive from '@/components/jsx/iframe-responsive'
```

Only the components registered in `components/MDXComponents.tsx` plus anything explicitly
imported are usable inside MDX.

**Diagrams:** sequence diagrams, flowcharts, and other graph-shaped visuals (including
Mermaid blocks in `context.md`) go in a ` ```mermaid ` fence. No component or import
needed. Add `accTitle:` / `accDescr:` lines for accessibility. Reserve hand-drawn SVG JSX
components (like `content-transfer-flow`, `poc-page-composition`) for layouts Mermaid
draws poorly, such as page-region or box-composition diagrams.

### 8. Write the body

Write the post in the Voice & Tone DNA above. Preserve the author's real artifacts from
`post.txt` verbatim where they matter — code blocks, JSON, stack traces, GUIDs, paths,
endpoints — these are the substance. Structure with clear headings and the appropriate
narrative arc. Keep it concise.

**The author's prose is a rough draft, not copy.** `post.txt` is written fast. Its
sentences tell you *what* to say, not *how* to say it:

- Fixing typos is the minimum, not the job. A sentence that only got its spelling fixed
  isn't finished. Rewrite run-ons, dangling clauses, mixed metaphors and piled-up hedges
  ("honestly", "really", "so that… instead of…") into clean sentences.
- Keep the author's point, their opinions and the phrases they clearly chose on purpose
  (a joke, a quoted phrase like "head in the clouds", an emoji they asked for). Drop the
  rest of the original wording when a rewrite reads better.
- Parenthetical and bracketed notes are instructions, not content: "(craft this with
  other context, not word for word)", "end this with #YOLO", `:planeemoji`,
  `[marketing-centric blog post]`. Follow them and never leave them in the post. "Not
  word for word" means write a new paragraph informed by the rest of the notes and
  `context.md`, not a cleaned-up copy.
- Text stays verbatim only for artifacts (code, JSON, paths, GUIDs, error text) and
  direct quotes the notes mark as quotes.
- This applies equally to prose the author adds later in the conversation ("add a line
  saying…").

Before presenting the draft, compare every paragraph that came from the author's prose
with its source. If it still follows the source sentence by sentence, rewrite it.

Then reread every sentence that opens with "The" + a label + "is/was" (or ends its first
clause in a colon) and rewrite it subject-first (see **Lead with the real subject** above).

Include the `<TLDR>` callout after the intro (see **TLDR** above). Write it last, once
the body is settled, so it summarizes what the post actually says.

### 9. Confirm, then write (per folder)

For **each** pending folder, before writing anything:
1. Present the proposed **title, date, tags, summary**, the **image copy plan**, any
   **new JSX components** you'd create, and the **drafted intro paragraph(s)** (that's
   where the author's own wording most often lands, so it's the first thing to check).
2. Wait for the user's approval (or edits).
3. On approval:
   - Write the post to `data/blog/<year>/<slug>.mdx` (year from the post date; create the
     year folder if needed).
   - Copy the referenced images into `blog-content-images/<slug>/` (and the thumbnail into
     `blog-thumbnails/` if custom).
   - Optimize the copied images in place (step 6).
   - Create any approved JSX components in `components/jsx/`.
   - **Rename the source folder** to prefix it with `[done] ` (e.g.
     `[done] page builder media upload failed for page author`) so it's skipped next run.
     The prefix keeps finished folders sorted together at the top of `.genblog/`.

Do this for every pending folder, confirming each one individually.

---

## Quick reference

| Thing | Value |
|---|---|
| Source notes | `.genblog/<folder>/post.txt` |
| Pending = | folder name has no `[done]` substring |
| Post output | `data/blog/<year>/<slug>.mdx` |
| Content images | `public/static/images/blog-content-images/<slug>/` |
| Image optimization | `sharp` (in node_modules): max 1600px wide, recompress in place, skip gif/svg |
| Thumbnails | `public/static/images/blog-thumbnails/` |
| Default thumbnail | `/static/images/blog-thumbnails/500x300_SitecoreAI.png` |
| Image ref syntax in notes | `insert "filename.png"` |
| `draft` | always `false` |
| Max tags | 5 |
| TLDR | `<TLDR>` from `@/components/jsx/tldr` on **every** post, after the intro; plain language, 1–3 code spans max |
| Author prose in notes | Rough draft: rewrite it, don't just fix typos. Parenthetical notes are instructions, never content |
| Custom components | `components/jsx/` (import after frontmatter) |
| Mark done | rename folder to `[done] <folder>` (prefix) **after approval** |

## Notes

- After posts are written, the user can run `yarn dev` to preview (drafts visible
  locally) or `yarn build` to regenerate tag data, the search index, and RSS.
- Don't hand-edit `app/tag-data.json` or `public/search.json` — they're build outputs.
- The MDX pipeline supports GFM, GitHub-style alerts (`> [!NOTE]`), KaTeX math, code
  titles, Prism syntax highlighting, and Mermaid diagrams (` ```mermaid ` fences, rendered
  client-side with the hand-drawn look and the site's light/dark theme) — use
  language-tagged fences for code.
- Escape dollar signs in prose as `\$` (`\$2,000`, `under \$500`). KaTeX math is on, so
  two `$` in one paragraph render everything between them as a formula. Code spans and
  fences are safe and need no escaping.

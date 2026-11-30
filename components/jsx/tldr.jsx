/**
 * TL;DR callout for the top of a post.
 *
 * Usage (MDX):
 *   import TLDR from '@/components/jsx/tldr'
 *
 *   <TLDR>One-line summary with `inline code` and **bold**.</TLDR>
 *
 *   <TLDR quotes italic label="In short">
 *
 *   Multi-paragraph content works too — leave blank lines inside the tags.
 *
 *   </TLDR>
 *
 * Props:
 *   quotes  – wrap the content in curly quotes (default false)
 *   italic  – italicize the content (default false)
 *   label   – badge text (default "TL;DR")
 */
const TLDR = ({ children, quotes = false, italic = false, label = 'TL;DR' }) => (
  <aside
    role="note"
    aria-label={label}
    className={`tldr relative my-8 overflow-hidden rounded-r-xl border-l-[6px] border-amber-400 bg-gradient-to-br from-amber-50 via-amber-50/60 to-transparent py-5 pr-5 pl-6 shadow-sm ring-1 ring-amber-200/70 dark:border-amber-400 dark:from-amber-400/10 dark:via-amber-400/5 dark:ring-amber-400/20 ${
      quotes ? 'tldr--quotes' : ''
    }`}
  >
    <div className="mb-3 flex items-center gap-2">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold tracking-widest text-amber-950 uppercase shadow-sm">
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" className="fill-current">
          <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" />
        </svg>
        {label}
      </span>
    </div>
    <div
      className={`tldr__body text-[1.05rem] leading-relaxed text-gray-800 dark:text-gray-100 ${
        italic ? 'italic' : 'not-italic'
      }`}
    >
      {children}
    </div>
  </aside>
)

export default TLDR

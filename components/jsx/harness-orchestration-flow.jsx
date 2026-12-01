/**
 * Christian Hahn's agent harness inside a Content SDK app, from brief to live site.
 * Theme-aware rebuild of the flow export's orchestration diagram, in the same sketch style as
 * content-transfer-flow.jsx.
 *
 * Usage (MDX):
 *   import HarnessOrchestrationFlow from '@/components/jsx/harness-orchestration-flow'
 *
 *   <HarnessOrchestrationFlow />
 */

const SKETCH_FONT = "'Comic Sans MS', 'Segoe Print', 'Bradley Hand', 'Chalkboard SE', cursive"
const MONO_FONT = "ui-monospace, 'Cascadia Code', Consolas, 'Courier New', monospace"

const MUTED = 'fill-gray-500 dark:fill-gray-400'
const CMD = 'fill-indigo-600 dark:fill-indigo-300'
const GATE_TEXT = 'fill-amber-700 dark:fill-amber-300'

/* A role inside a phase card: name, slash command, one-line description */
const Entry = ({ x, y, role, cmd, desc }) => (
  <>
    <text x={x} y={y} fontSize="14" fontWeight="700">
      {role}
    </text>
    {cmd && (
      <text x={x} y={y + 17} fontSize="13" fontWeight="700" fontFamily={MONO_FONT} className={CMD}>
        {cmd}
      </text>
    )}
    <text x={x} y={cmd ? y + 33 : y + 17} fontSize="11.5" className={MUTED}>
      {desc}
    </text>
  </>
)

/* Phase card header: number + name on the left, optional hint on the right */
const Header = ({ x, y, title, hint }) => (
  <>
    <text x={x + 16} y={y + 26} fontSize="15" fontWeight="700" letterSpacing="0.6">
      {title}
    </text>
    {hint && (
      <text x={x + 252} y={y + 26} fontSize="11" textAnchor="end" className={MUTED}>
        {hint}
      </text>
    )}
  </>
)

/* Gate label above a diamond between cards */
const GateLabel = ({ x, y, name }) => (
  <g textAnchor="middle" fontSize="11" fontWeight="700" className={GATE_TEXT}>
    <text x={x} y={y - 29}>
      {name}
    </text>
    <text x={x} y={y - 17} fontWeight="400">
      gate
    </text>
  </g>
)

/* Small inline gate inside a card */
const InlineGate = ({ x, y, label }) => (
  <>
    <polygon
      points={`${x},${y - 7} ${x + 7},${y} ${x},${y + 7} ${x - 7},${y}`}
      className="fill-amber-400 stroke-amber-600 dark:stroke-amber-300"
      strokeWidth="1.5"
    />
    <text x={x + 14} y={y + 4} fontSize="11.5" fontWeight="700" className={GATE_TEXT}>
      {label}
    </text>
  </>
)

const diamond = (cx, cy) => `${cx},${cy - 12} ${cx + 12},${cy} ${cx},${cy + 12} ${cx - 12},${cy}`

/* "Where outputs land" box (drawn in the wobbled shape group) and its label (crisp text group) */
const DestinationBox = ({ x, className }) => (
  <rect x={x} y="692" width="220" height="72" rx="9" className={className} />
)

const DestinationLabel = ({ x, title, lines, titleClass }) => (
  <>
    <g textAnchor="middle">
      <text x={x + 110} y="716" fontSize="13.5" fontWeight="700" className={titleClass}>
        {title}
      </text>
      {lines.map((line, i) => (
        <text key={line} x={x + 110} y={735 + i * 16} fontSize="11.5" className={MUTED}>
          {line}
        </text>
      ))}
    </g>
  </>
)

const HarnessOrchestrationFlow = () => (
  <figure className="not-prose my-8">
    <svg
      viewBox="0 0 960 822"
      role="img"
      aria-label="Christian Hahn's harness, from a one-prompt brief to a live SitecoreAI site. An orchestrator in the main Claude Code session asks up-front questions, then spawns isolated sub-agents through six phases: spec (a product manager writes the PRD and a fresh one challenges it), design (SitecoreAI discovery, architect, UI designer), plan and set up (task breakdown, then DevOps provisions SitecoreAI), build (developer, fresh code reviewer and QA loop per component until green), ship (a pull request a human merges), and content plus publish (a content author writes pages through the Marketer MCP, a fresh QA audits them, then DevOps publishes). Gates stop the run only if you keep them. Outputs land in the Content SDK repo, the SitecoreAI instance, GitHub and Vercel."
      className="mx-auto h-auto w-full"
      style={{ fontFamily: SKETCH_FONT }}
    >
      <defs>
        {/* roughen strokes so boxes/arrows look hand-drawn */}
        <filter id="hof-sketch" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.018"
            numOctaves="3"
            seed="11"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="3.5"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      {/* ---- shapes (wobbled) ---- */}
      <g filter="url(#hof-sketch)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* brief */}
        <rect
          x="16"
          y="16"
          width="134"
          height="96"
          rx="10"
          className="fill-gray-50 stroke-gray-500 dark:fill-gray-900 dark:stroke-gray-400"
        />

        {/* orchestrator */}
        <rect
          x="176"
          y="16"
          width="768"
          height="96"
          rx="10"
          className="fill-indigo-50 stroke-indigo-500 dark:fill-indigo-950 dark:stroke-indigo-400"
        />

        {/* phase cards */}
        <g className="fill-white stroke-gray-400 dark:fill-gray-900 dark:stroke-gray-500">
          <rect x="16" y="152" width="268" height="210" rx="10" />
          <rect x="346" y="152" width="268" height="210" rx="10" />
          <rect x="676" y="152" width="268" height="210" rx="10" />
          <rect x="16" y="408" width="268" height="240" rx="10" />
          <rect x="346" y="408" width="268" height="240" rx="10" />
          <rect x="676" y="408" width="268" height="240" rx="10" />
        </g>
        <g className="stroke-gray-300 dark:stroke-gray-600" strokeWidth="1.5">
          <line x1="16" y1="190" x2="284" y2="190" />
          <line x1="346" y1="190" x2="614" y2="190" />
          <line x1="676" y1="190" x2="944" y2="190" />
          <line x1="16" y1="446" x2="284" y2="446" />
          <line x1="346" y1="446" x2="614" y2="446" />
          <line x1="676" y1="446" x2="944" y2="446" />
        </g>

        {/* where outputs land */}
        <DestinationBox
          x={16}
          className="fill-sky-50 stroke-sky-600 dark:fill-sky-950 dark:stroke-sky-400"
        />
        <DestinationBox
          x={252}
          className="fill-rose-50 stroke-rose-600 dark:fill-rose-950 dark:stroke-rose-400"
        />
        <DestinationBox
          x={488}
          className="fill-gray-50 stroke-gray-500 dark:fill-gray-900 dark:stroke-gray-400"
        />
        <DestinationBox
          x={724}
          className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950 dark:stroke-emerald-400"
        />

        {/* arrows (gray) */}
        <g className="fill-gray-400 stroke-gray-400 dark:fill-gray-500 dark:stroke-gray-500">
          {/* brief -> orchestrator */}
          <line x1="150" y1="64" x2="168" y2="64" />
          <polygon points="175,64 166,59 166,69" stroke="none" />
          {/* orchestrator -> spec */}
          <line x1="150" y1="112" x2="150" y2="143" />
          <polygon points="150,150 145,141 155,141" stroke="none" />
          {/* spec -> design -> plan */}
          <line x1="284" y1="257" x2="301" y2="257" />
          <line x1="327" y1="257" x2="338" y2="257" />
          <polygon points="345,257 336,252 336,262" stroke="none" />
          <line x1="614" y1="257" x2="631" y2="257" />
          <line x1="657" y1="257" x2="668" y2="257" />
          <polygon points="675,257 666,252 666,262" stroke="none" />
          {/* plan -> build (wraps to the second row) */}
          <path d="M 810 362 V 384 H 150 V 399" fill="none" />
          <polygon points="150,406 145,397 155,397" stroke="none" />
          {/* build -> ship -> content */}
          <line x1="284" y1="528" x2="301" y2="528" />
          <line x1="327" y1="528" x2="338" y2="528" />
          <polygon points="345,528 336,523 336,533" stroke="none" />
          <line x1="614" y1="528" x2="668" y2="528" />
          <polygon points="675,528 666,523 666,533" stroke="none" />
        </g>

        {/* build loop: QA back up to Developer */}
        <g className="fill-rose-500 stroke-rose-500 dark:fill-rose-400 dark:stroke-rose-400">
          <path d="M 36 590 H 27 V 466" fill="none" />
          <polygon points="27,459 22,468 32,468" stroke="none" />
        </g>

        {/* gates between phases */}
        <g className="fill-amber-400 stroke-amber-600 dark:stroke-amber-300" strokeWidth="1.8">
          <polygon points={diamond(315, 257)} />
          <polygon points={diamond(645, 257)} />
          <polygon points={diamond(315, 528)} />
        </g>
      </g>

      {/* ---- text (crisp, not wobbled) ---- */}
      <g className="fill-gray-800 dark:fill-gray-100">
        {/* brief */}
        <g textAnchor="middle">
          <text x="83" y="50" fontSize="17" fontWeight="700">
            Brief
          </text>
          <text x="83" y="72" fontSize="11.5" className={MUTED}>
            one prompt, e.g.
          </text>
          <text x="83" y="90" fontSize="12" fontStyle="italic">
            “a hiking website”
          </text>
        </g>

        {/* orchestrator */}
        <g textAnchor="middle">
          <text
            x="560"
            y="42"
            fontSize="15"
            fontWeight="700"
            className="fill-indigo-700 dark:fill-indigo-300"
          >
            Orchestrator · Team Lead in the main Claude Code session
          </text>
          <text x="560" y="63" fontSize="12.5">
            Asks once, up front: platform, weight (bug, FRD or PRD), and a scope dial:
          </text>
          <text x="560" y="81" fontSize="12.5">
            grill depth, MVP or full vision, which gates to keep, test cadence, content authoring
          </text>
          <text x="560" y="99" fontSize="12.5" className="fill-indigo-700 dark:fill-indigo-300">
            Spawns isolated sub-agents (pinned model, file paths only) · tracks state in
            current-run.json
          </text>
        </g>
        <text x="160" y="134" fontSize="11" className={MUTED}>
          runs the stages in order
        </text>

        {/* 1 SPEC */}
        <Header x={16} y={152} title="1 · SPEC" hint="grill, then challenge" />
        <Entry
          x={32}
          y={212}
          role="Product Manager"
          cmd="/create-prd"
          desc="grills you, then writes the PRD"
        />
        <Entry
          x={32}
          y={264}
          role="Fresh Product Manager"
          cmd="/challenge-prd"
          desc="cold-reads the PRD and grills again"
        />

        {/* 2 DESIGN */}
        <Header x={346} y={152} title="2 · DESIGN" hint="instance first" />
        <Entry
          x={362}
          y={212}
          role="SitecoreAI discovery"
          cmd="/discover-sitecoreai"
          desc="reads what already exists"
        />
        <Entry
          x={362}
          y={264}
          role="Software Architect"
          cmd="/architect"
          desc="blueprint + ADRs, may cut an MVP"
        />
        <Entry
          x={362}
          y={316}
          role="UI Designer"
          cmd="/design"
          desc="1–3 clickable POCs, you pick one"
        />

        {/* 3 PLAN + SET UP */}
        <Header x={676} y={152} title="3 · PLAN + SET UP" />
        <Entry
          x={692}
          y={212}
          role="Lead Developer, then QA"
          cmd="/task-breakdown"
          desc="component-sized tranches, tests first"
        />
        <InlineGate x={699} y={267} label="go_live gate before tenant writes" />
        <Entry
          x={692}
          y={296}
          role="DevOps Engineer"
          cmd="/provision-sitecoreai"
          desc="CM, editing host + site (Deploy API)"
        />

        {/* gates between phases */}
        <GateLabel x={315} y={257} name="Spec" />
        <GateLabel x={645} y={257} name="Design" />
        <GateLabel x={315} y={528} name="Build" />
        <g textAnchor="middle" fontSize="11" className={MUTED}>
          <text x="645" y="504">
            after
          </text>
          <text x="645" y="516">
            merge
          </text>
        </g>

        {/* 4 BUILD */}
        <Header x={16} y={408} title="4 · BUILD" hint="one component at a time" />
        <Entry
          x={40}
          y={468}
          role="Developer"
          cmd="/implement"
          desc="component + its Sitecore schema"
        />
        <Entry
          x={40}
          y={520}
          role="Fresh Developer"
          cmd="/code-review"
          desc="reviews the diff against the tasks"
        />
        <Entry
          x={40}
          y={572}
          role="QA Specialist"
          cmd="/test"
          desc="Playwright + inline-editing audits"
        />
        <text
          x="40"
          y="628"
          fontSize="11.5"
          fontWeight="700"
          className="fill-rose-600 dark:fill-rose-400"
        >
          ↺ loops until green (max 5)
        </text>

        {/* 5 SHIP */}
        <Header x={346} y={408} title="5 · SHIP" hint="code only" />
        <Entry
          x={362}
          y={468}
          role="PM · Doc Writer · Developer"
          cmd="/ship"
          desc="ship report, README, CHANGELOG, PR"
        />
        <Entry
          x={362}
          y={520}
          role="Content SDK close-out"
          desc="cm/ pull, editing host on preview"
        />
        <text x="362" y="590" fontSize="12" fontStyle="italic">
          A human reviews and merges the PR.
        </text>

        {/* 6 CONTENT + PUBLISH */}
        <Header x={676} y={408} title="6 · CONTENT + PUBLISH" />
        <Entry
          x={692}
          y={468}
          role="Content Author"
          cmd="/author-content"
          desc="writes pages via the Marketer MCP"
        />
        <Entry
          x={692}
          y={520}
          role="Fresh QA Specialist"
          cmd="/test-content"
          desc="audits the rendered pages"
        />
        <InlineGate x={699} y={571} label="final + go_live: last look" />
        <Entry
          x={692}
          y={598}
          role="DevOps Engineer"
          cmd="/publish"
          desc="scoped publish to live Edge"
        />

        {/* where outputs land */}
        <text x="16" y="682" fontSize="12" fontWeight="700" letterSpacing="1.2" className={MUTED}>
          WHERE OUTPUTS LAND
        </text>
        <DestinationLabel
          x={16}
          title="Content SDK app repo"
          lines={['PRD, plans, components', 'serialized items in cm/']}
          titleClass="fill-sky-700 dark:fill-sky-300"
        />
        <DestinationLabel
          x={252}
          title="SitecoreAI instance"
          lines={['CM env, editing host, site', 'templates, renderings, pages']}
          titleClass="fill-rose-700 dark:fill-rose-300"
        />
        <DestinationLabel
          x={488}
          title="GitHub"
          lines={['one commit per component', 'PR opened by /ship']}
          titleClass="fill-gray-700 dark:fill-gray-200"
        />
        <DestinationLabel
          x={724}
          title="Vercel"
          lines={['live head app', 'redeployed by /publish']}
          titleClass="fill-emerald-700 dark:fill-emerald-300"
        />

        {/* legend */}
        <text x="16" y="792" fontSize="11.5" className={MUTED}>
          ◆ A gate stops the run only if you keep it. All five are on by default; untick them all
          for a fully autonomous run.
        </text>
        <text x="16" y="810" fontSize="11.5" className={MUTED}>
          Model pins: Opus for the orchestrator and planning roles · Sonnet for the developer,
          reviewer and QA.
        </text>
      </g>
    </svg>
    <figcaption className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
      Christian Hahn&apos;s flow export, run in Claude Code (repo state as of 2026-11-05).
    </figcaption>
  </figure>
)

export default HarnessOrchestrationFlow

import Link from "@/components/site/link"
import { DocsCodeBlock } from "@/components/docs/docs-code-block"
import { DocsComponentPage } from "@/components/docs/docs-component-page"
import {
  DocsCode,
  DocsParagraph,
  DocsSection,
} from "@/components/docs/docs-content"
import { DocsExample } from "@/components/docs/docs-example"
import { DocsInstall } from "@/components/docs/docs-install"
import {
  DocsAttributesTable,
  DocsKeyboardTable,
  DocsPropsTable,
} from "@/components/docs/docs-props-table"
import { UiSdkWaterfallDemo } from "@/components/examples/ui-sdk-waterfall/demo"
import { UiSdkWaterfallNested } from "@/components/examples/ui-sdk-waterfall/nested"
import { UiSdkWaterfallNetwork } from "@/components/examples/ui-sdk-waterfall/network"
import { UiSdkWaterfallRtl } from "@/components/examples/ui-sdk-waterfall/rtl"
import { UiSdkWaterfallSimple } from "@/components/examples/ui-sdk-waterfall/simple"
import { UiSdkWaterfallZoom } from "@/components/examples/ui-sdk-waterfall/zoom"
import { getDocsComponentMetadata } from "@/lib/docs-metadata"

export const metadata = getDocsComponentMetadata("ui-sdk-waterfall")

const layerCode = `@layer ui-sdk;

@import "tailwindcss";`

const importCode = `import {
  Waterfall,
  WaterfallBar,
  WaterfallRow,
  WaterfallRowHeader,
  type WaterfallData,
} from "@/components/ui/ui-sdk-waterfall"`

const usageCode = `const requests: WaterfallData = [
  { value: "document", label: "/", start: 0, duration: 182 },
  { value: "script", label: "app.js", start: 192, duration: 410 },
]

<Waterfall aria-label="Network requests" items={requests} />`

const rowsCode = `<Waterfall aria-label="Network requests" items={requests}>
  {requests.map((request) => (
    <WaterfallRow key={request.value} value={request.value}>
      <WaterfallRowHeader>{request.label}</WaterfallRowHeader>
      <WaterfallBar />
    </WaterfallRow>
  ))}
</Waterfall>`

const compositionCode = `Waterfall
├── WaterfallHeaderRow
│   ├── WaterfallColumnHeader
│   └── WaterfallColumnHeader
│       ├── WaterfallAxis
│       │   └── WaterfallTick
│       └── WaterfallMark
└── WaterfallRow
    ├── WaterfallRowHeader
    │   └── WaterfallIndicator
    ├── WaterfallCell
    └── WaterfallBar`

const visibleCode = `const [expanded, setExpanded] = React.useState(["checkout"])
const rows = visibleWaterfallRows(trace, expanded)

<Waterfall items={trace} expanded={expanded} onExpandedChange={setExpanded}>
  {rows.map(({ item }) => (
    <WaterfallRow key={item.value} value={item.value}>…</WaterfallRow>
  ))}
</Waterfall>`

const controllerCode = `const [spans] = React.useState(() => createWaterfallController())

<Waterfall items={trace} controller={spans}>…</Waterfall>

spans.expandAll()
spans.reveal("gateway")`

const changeDetailsCode = `<Waterfall
  onExpandedChange={(expanded, details) => {
    if (details.source === "agent" && expanded.length > 20) {
      details.cancel()
    }
  }}
>`

const renderType = "ReactElement | (props, state) => ReactElement"

const rowAttributes = [
  {
    name: "data-level",
    description: "The span’s depth, from 1. Also --waterfall-level.",
  },
  { name: "data-branch", description: "On a span with children." },
  {
    name: "data-expanded",
    description: "While a span with children is expanded.",
  },
  { name: "data-selected", description: "On the selected span." },
]

export default function Page() {
  return (
    <DocsComponentPage slug="ui-sdk-waterfall">
      <DocsExample file="ui-sdk-waterfall/demo">
        <UiSdkWaterfallDemo />
      </DocsExample>

      <DocsInstall
        dependencies={[
          "@ui-sdk/react@0.1.0-beta.26",
          "@ui-sdk/core@0.1.0-beta.26",
          "@tabler/icons-react",
          "cn",
        ]}
        files={["components/ui/ui-sdk-waterfall.tsx"]}
      />

      <DocsSection title="Usage">
        <DocsParagraph>
          UI SDK adds a little CSS of its own in a cascade layer named{" "}
          <DocsCode>ui-sdk</DocsCode>. Declare that layer at the top of your
          global stylesheet, above the Tailwind import, so your classes win over
          it.
        </DocsParagraph>
        <DocsCodeBlock code={layerCode} lang="css" />
        <DocsCodeBlock code={importCode} />
        <DocsCodeBlock code={usageCode} />
        <DocsParagraph>
          Use a waterfall for anything with a start and a duration that nests:
          an agent run, an OpenTelemetry trace, a page’s network requests or the
          steps of a build. Each span has a <DocsCode>value</DocsCode>, a{" "}
          <DocsCode>label</DocsCode>, a <DocsCode>start</DocsCode> and a{" "}
          <DocsCode>duration</DocsCode> in milliseconds, and the spans it
          started as <DocsCode>children</DocsCode>. Without children, the
          waterfall renders a row for every span. For steps without timings, use{" "}
          <Link href="/docs/ui-sdk-timeline">Timeline</Link>.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Composition">
        <DocsCodeBlock code={compositionCode} lang="text" />
        <DocsParagraph>
          To add columns or a header, render a <DocsCode>WaterfallRow</DocsCode>{" "}
          for each span. The rows are flat siblings: the waterfall reads each
          one’s level and place from <DocsCode>items</DocsCode>, and hides the
          rows inside a collapsed span.
        </DocsParagraph>
        <DocsCodeBlock code={rowsCode} />
        <DocsParagraph>
          <DocsCode>WaterfallRowHeader</DocsCode> names the span and holds the{" "}
          <DocsCode>WaterfallIndicator</DocsCode> of a span with children.{" "}
          <DocsCode>WaterfallCell</DocsCode> is any other column, like a size or
          a duration. <DocsCode>WaterfallBar</DocsCode> is the cell on the time
          axis. In the header, the first column lines up with the row headers,
          the last with the bars, and any in between with the cells.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Examples">
        <DocsExample
          file="ui-sdk-waterfall/network"
          title="Network requests"
          description={
            <>
              <DocsCode>WaterfallAxis</DocsCode> draws round times, at most{" "}
              <DocsCode>maxTicks</DocsCode> of them, and{" "}
              <DocsCode>WaterfallMark</DocsCode> draws a moment across every
              row. <DocsCode>getBarLabel</DocsCode> adds each request’s size to
              what screen readers hear.
            </>
          }
        >
          <UiSdkWaterfallNetwork />
        </DocsExample>
        <DocsExample
          file="ui-sdk-waterfall/nested"
          title="Nested spans"
          description={
            <>
              Keep <DocsCode>expanded</DocsCode> in state and render only the
              rows that show with <DocsCode>visibleWaterfallRows</DocsCode>. A
              row press selects its span for a details panel, and a controller
              expands, collapses and reveals spans.
            </>
          }
        >
          <UiSdkWaterfallNested />
        </DocsExample>
        <DocsExample
          file="ui-sdk-waterfall/zoom"
          title="Zoom"
          description={
            <>
              <DocsCode>range</DocsCode> sets the stretch of time the axis
              shows. Change it to zoom or pan; bars outside it shrink to its
              edge, and the ticks pick smaller steps.
            </>
          }
        >
          <UiSdkWaterfallZoom />
        </DocsExample>
        <DocsExample
          file="ui-sdk-waterfall/simple"
          title="Rows from data"
          description={
            <>
              With only <DocsCode>items</DocsCode>, every span gets a row with
              its name and bar, and spans with children get an indicator.
            </>
          }
        >
          <UiSdkWaterfallSimple />
        </DocsExample>
        <DocsExample
          file="ui-sdk-waterfall/rtl"
          title="Right to left"
          description={
            <>
              Inside <DocsCode>dir="rtl"</DocsCode>, time runs from the right,
              Left and Right swap, and <DocsCode>locale</DocsCode> sets the
              digits.
            </>
          }
        >
          <UiSdkWaterfallRtl />
        </DocsExample>
      </DocsSection>

      <DocsSection title="Rows that show">
        <DocsParagraph>
          Spans start collapsed. You can render every row and let the waterfall
          hide the ones inside collapsed spans, or keep{" "}
          <DocsCode>expanded</DocsCode> in state and pass it to{" "}
          <DocsCode>visibleWaterfallRows(items, expanded)</DocsCode>, which
          returns the open rows in order with each one’s{" "}
          <DocsCode>item</DocsCode>, <DocsCode>parent</DocsCode>,{" "}
          <DocsCode>level</DocsCode> and <DocsCode>index</DocsCode>.
        </DocsParagraph>
        <DocsCodeBlock code={visibleCode} />
        <DocsParagraph>
          For traces with thousands of spans, render only the rows in view. Give
          the waterfall <DocsCode>aria-rowcount</DocsCode> and each row{" "}
          <DocsCode>aria-rowindex</DocsCode>, and scroll the row{" "}
          <DocsCode>onHighlight</DocsCode> reports into view so the keyboard can
          reach rows that aren’t rendered yet.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Controller">
        <DocsParagraph>
          Create a controller with{" "}
          <DocsCode>createWaterfallController</DocsCode> to expand, collapse,
          select or focus spans from outside, like an Expand all button or a
          link from an error to its span.
        </DocsParagraph>
        <DocsCodeBlock code={controllerCode} />
        <DocsAttributesTable
          label="Controller"
          attributes={[
            { name: "getValue()", description: "The selected span, or null." },
            {
              name: "setValue(value, options?)",
              description: "Selects a span, or nothing with null.",
            },
            {
              name: "getExpanded() / setExpanded(values, options?)",
              description: "Reads or sets exactly which spans are expanded.",
            },
            {
              name: "isExpanded(value)",
              description: "Whether a span is expanded.",
            },
            {
              name: "expand / collapse / toggle(value, options?)",
              description:
                "Changes one span. Collapsing moves focus inside it to its row.",
            },
            {
              name: "expandAll / collapseAll(options?)",
              description: "Changes every span with children.",
            },
            {
              name: "reveal(value)",
              description: "Expands a span’s ancestors and focuses its row.",
            },
            {
              name: "focus(value?)",
              description:
                "Focuses a span’s row, or the row with the tab stop.",
            },
          ]}
        />
      </DocsSection>

      <DocsSection title="Change details">
        <DocsParagraph>
          Selection and expansion are separate. Each change goes through{" "}
          <DocsCode>onValueChange</DocsCode> or{" "}
          <DocsCode>onExpandedChange</DocsCode> first, with a details object.
          Call <DocsCode>details.cancel()</DocsCode> to stop it.
        </DocsParagraph>
        <DocsCodeBlock code={changeDetailsCode} />
        <DocsAttributesTable
          label="Reasons"
          attributes={[
            {
              name: "trigger-press",
              description: "The indicator was pressed. Expansion only.",
            },
            {
              name: "list-navigation",
              description: "Right or Left expanded or collapsed a row.",
            },
            {
              name: "item-press",
              description: "A press, Enter or Space selected a row.",
            },
            {
              name: "imperative",
              description: "A controller or an agent made the change.",
            },
          ]}
        />
      </DocsSection>

      <DocsSection title="Agents">
        <DocsParagraph>
          An agent connected through the{" "}
          <Link href="/docs/ui-sdk-agents">agent bridge</Link> sees every span
          by value and label, collapsed ones included, with the selected span
          and the expanded list. It can select, expand and collapse, so it can
          open the slow part of a trace and point a person at it. It doesn’t see
          timings: put them in a label if it needs them.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Server rendering">
        <DocsParagraph>
          Rows, bars and their positions render on the server, so the waterfall
          shows before the page hydrates. Times are formatted in English until
          then, and after in the page’s <DocsCode>lang</DocsCode> unless you
          pass <DocsCode>locale</DocsCode>.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Keyboard">
        <DocsKeyboardTable
          keys={[
            {
              keys: ["ArrowDown", "ArrowUp"],
              description:
                "Focus the next or previous row. In a cell, keep the column.",
            },
            {
              keys: ["ArrowRight"],
              description:
                "On a row, expand it or move into its first cell. In a cell, move right.",
            },
            {
              keys: ["ArrowLeft"],
              description:
                "In a cell, move left, then back to the row. On a row, collapse it or focus its parent.",
            },
            {
              keys: ["Home", "End"],
              description:
                "Focus the first or last row, or in a cell the row’s first or last cell.",
            },
            {
              keys: ["Control", "Home", "End"],
              description:
                "Focus the first or last row, keeping the column. ⌘ on a Mac.",
            },
            {
              keys: ["PageDown", "PageUp"],
              description: "Move a page of rows.",
            },
            { keys: ["Enter", "Space"], description: "Select the row." },
            {
              keys: ["a–z"],
              description:
                "Focus the next row whose label starts with the text.",
            },
          ]}
        />
        <DocsParagraph>
          The waterfall is one tab stop. Tab enters at the selected row, or the
          first, then returns to the row or cell focused last. In right-to-left
          text, Left and Right swap.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Accessibility">
        <DocsParagraph>
          The waterfall follows the WAI-ARIA treegrid pattern. Rows carry their
          level, place among siblings, selection and expansion. The row header
          is a <DocsCode>rowheader</DocsCode>, so screen readers repeat the
          span’s name as focus moves down a column, and each bar is a{" "}
          <DocsCode>gridcell</DocsCode> labelled with when its span starts and
          how long it lasts. The axis is hidden from screen readers, who hear
          each bar’s own times instead.
        </DocsParagraph>
        <DocsParagraph>
          Spans with children have solid bars and the others lighter ones, and
          the selected row is filled. Rows are 44px tall on touch screens, and
          forced colors mode draws bars in the system highlight color.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="API reference">
        <DocsParagraph>
          Each part wraps the UI SDK part of the same name and accepts all of
          its props, including <DocsCode>render</DocsCode> and a{" "}
          <DocsCode>className</DocsCode> that can be a function of the part’s
          state.
        </DocsParagraph>
        <DocsSection title="Waterfall" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "items",
                type: "WaterfallData",
                description:
                  "The spans: value, label, start, duration and children. Required.",
              },
              {
                name: "range",
                type: "[number, number]",
                description:
                  "The stretch of time the axis shows. Defaults to the earliest start to the latest end.",
              },
              {
                name: "value",
                type: "string | null",
                description: "The selected span.",
              },
              {
                name: "defaultValue",
                type: "string | null",
                description: "The span selected at first, when uncontrolled.",
              },
              {
                name: "onValueChange",
                type: "(value, details) => void",
                description: "Runs before the selection changes.",
              },
              {
                name: "expanded",
                type: "string[]",
                description: "The expanded spans.",
              },
              {
                name: "defaultExpanded",
                type: "string[]",
                description: "The spans expanded at first, when uncontrolled.",
              },
              {
                name: "onExpandedChange",
                type: "(expanded, details) => void",
                description: "Runs before spans expand or collapse.",
              },
              {
                name: "onHighlight",
                type: "(value, details) => void",
                description:
                  "Runs when the keyboard moves to a row, with its index among the rows that show.",
              },
              {
                name: "format",
                type: "Intl.NumberFormatOptions | (ms: number) => string",
                description:
                  "How times read on the axis and to screen readers.",
              },
              {
                name: "locale",
                type: "string",
                description:
                  "The locale times are formatted in. Defaults to the page’s lang once interactive.",
              },
              {
                name: "getBarLabel",
                type: "(item, details) => string",
                description:
                  "What screen readers hear for a bar. details holds the formatted start and duration.",
              },
              {
                name: "controller",
                type: "WaterfallController",
                description: "Created with createWaterfallController().",
              },
              {
                name: "debug",
                type: "boolean",
                default: "false",
                description:
                  "Logs every change with its reason to the console, in development builds.",
              },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="waterfall"',
                description: "Target the treegrid in CSS.",
              },
              {
                name: "--waterfall-label",
                description: "The name column’s width, 176px.",
              },
              {
                name: "--waterfall-cell",
                description: "Each extra column’s width, 64px.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection
          title="WaterfallHeaderRow and WaterfallColumnHeader"
          level={3}
        >
          <DocsPropsTable props={[{ name: "render", type: renderType }]} />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="waterfall-header-row"',
                description: "Target the header row.",
              },
              {
                name: 'data-slot="waterfall-column-header"',
                description:
                  "Target a column header. Name the timeline one with aria-label.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="WaterfallAxis" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "maxTicks",
                type: "number",
                default: "6",
                description:
                  "The most ticks it shows. Ticks fall on round times, so it may show fewer.",
              },
              {
                name: "children",
                type: "(state) => ReactNode",
                description: "Your own ticks, from state.ticks.",
              },
              { name: "render", type: renderType },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="waterfall-axis"',
                description: "Target the axis.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="WaterfallTick and WaterfallMark" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "time",
                type: "number",
                description: "The moment it marks, in milliseconds. Required.",
              },
              {
                name: "children",
                type: "ReactNode",
                description:
                  "What it shows. A tick shows its formatted time by default.",
              },
              { name: "render", type: renderType },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="waterfall-tick" / "waterfall-mark"',
                description: "Target a tick or a mark.",
              },
              {
                name: "--waterfall-tick / --waterfall-mark",
                description:
                  "Where its time sits on the axis, as a percentage.",
              },
              {
                name: "data-outside",
                description:
                  "On WaterfallMark, while its time is outside the range. It hides. A tick outside the range hides too.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="WaterfallRow" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "value",
                type: "string",
                description: "The span the row shows. Required.",
              },
              { name: "render", type: renderType },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="waterfall-row"',
                description: "Target a row in CSS.",
              },
              ...rowAttributes,
              {
                name: "--waterfall-start",
                description:
                  "Where the span starts on the axis, as a percentage.",
              },
              {
                name: "--waterfall-size",
                description:
                  "How much of the axis the span covers, as a percentage.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection
          title="WaterfallRowHeader, WaterfallCell and WaterfallBar"
          level={3}
        >
          <DocsPropsTable props={[{ name: "render", type: renderType }]} />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="waterfall-row-header"',
                description:
                  "The span’s name, indented by its level. A leaf lines up with its siblings’ labels.",
              },
              {
                name: 'data-slot="waterfall-cell"',
                description: "Any other column, right-aligned.",
              },
              {
                name: 'data-slot="waterfall-bar"',
                description: "The bar, drawn by its ::before.",
              },
              ...rowAttributes,
            ]}
          />
        </DocsSection>
        <DocsSection title="WaterfallIndicator" level={3}>
          <DocsPropsTable
            props={[
              { name: "children", type: "ReactNode", default: "a chevron" },
              { name: "render", type: renderType },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="waterfall-indicator"',
                description:
                  "Target the toggle. It turns a quarter when expanded.",
              },
              ...rowAttributes,
            ]}
          />
        </DocsSection>
        <DocsSection title="State" level={3}>
          <DocsParagraph>
            What render functions, state-based class names and slots receive,
            part by part.
          </DocsParagraph>
          <DocsAttributesTable
            label="Waterfall"
            attributes={[
              {
                name: "range: [number, number]",
                description: "The stretch of time the axis shows.",
              },
            ]}
          />
          <DocsAttributesTable
            label="WaterfallAxis"
            attributes={[
              {
                name: "ticks: WaterfallTickData[]",
                description: "The ticks it shows, at round times.",
              },
            ]}
          />
          <DocsAttributesTable
            label="WaterfallTick and WaterfallMark"
            attributes={[
              { name: "time: number", description: "The moment it marks." },
              { name: "label: string", description: "The time, formatted." },
              {
                name: "position: number",
                description: "Where it sits in the range, from 0 to 100.",
              },
              {
                name: "outside: boolean",
                description: "Whether it’s outside the range.",
              },
            ]}
          />
          <DocsAttributesTable
            label="WaterfallRow and its parts"
            attributes={[
              {
                name: "expanded: boolean",
                description: "Whether it’s expanded.",
              },
              {
                name: "selected: boolean",
                description: "Whether it’s selected.",
              },
              {
                name: "branch: boolean",
                description: "Whether it has children.",
              },
              { name: "level: number", description: "Its depth, from 1." },
            ]}
          />
        </DocsSection>
      </DocsSection>
    </DocsComponentPage>
  )
}

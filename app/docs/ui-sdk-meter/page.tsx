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
  DocsPropsTable,
} from "@/components/docs/docs-props-table"
import { UiSdkMeterContextWindow } from "@/components/examples/ui-sdk-meter/context-window"
import { UiSdkMeterDemo } from "@/components/examples/ui-sdk-meter/demo"
import { UiSdkMeterFormat } from "@/components/examples/ui-sdk-meter/format"
import { UiSdkMeterRange } from "@/components/examples/ui-sdk-meter/range"
import { UiSdkMeterRtl } from "@/components/examples/ui-sdk-meter/rtl"
import { UiSdkMeterSizes } from "@/components/examples/ui-sdk-meter/sizes"
import { UiSdkMeterThresholds } from "@/components/examples/ui-sdk-meter/thresholds"
import { UiSdkMeterValueLabel } from "@/components/examples/ui-sdk-meter/value-label"
import { getDocsComponentMetadata } from "@/lib/docs-metadata"

export const metadata = getDocsComponentMetadata("ui-sdk-meter")

const layerCode = `@layer ui-sdk;

@import "tailwindcss";`

const importCode = `import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from "@/components/ui/ui-sdk-meter"`

const usageCode = `<Meter value={68}>
  <MeterLabel>Storage used</MeterLabel>
  <MeterValue />
  <MeterTrack>
    <MeterIndicator />
  </MeterTrack>
</Meter>`

const compositionCode = `Meter
├── MeterLabel
├── MeterValue
└── MeterTrack
    └── MeterIndicator`

const stateCode = `<Meter
  value={usage}
  className={(state) => (state.percent >= 80 ? "[--meter-color:var(--color-warning)]" : undefined)}
>`

const renderType = "ReactElement | (props, state) => ReactElement"

export default function Page() {
  return (
    <DocsComponentPage slug="ui-sdk-meter">
      <DocsExample file="ui-sdk-meter/demo">
        <UiSdkMeterDemo />
      </DocsExample>

      <DocsInstall
        dependencies={[
          "@ui-sdk/react@0.1.0-beta.26",
          "@ui-sdk/core@0.1.0-beta.26",
          "class-variance-authority",
          "cn",
        ]}
        files={["components/ui/ui-sdk-meter.tsx"]}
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
          A meter shows a reading in a known range, like credits used this
          month, a context window or storage. Use{" "}
          <Link href="/docs/progress">Progress</Link> instead for a task working
          toward done, like an upload. A meter has no change callback: pass a
          new <DocsCode>value</DocsCode> when the reading changes.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Composition">
        <DocsCodeBlock code={compositionCode} lang="text" />
        <DocsParagraph>
          <DocsCode>MeterLabel</DocsCode> names the meter, or pass{" "}
          <DocsCode>aria-label</DocsCode> to the root instead.{" "}
          <DocsCode>MeterValue</DocsCode> shows the formatted reading and is
          hidden from screen readers, since the meter already announces it.{" "}
          <DocsCode>MeterTrack</DocsCode> sets the bar’s size, and{" "}
          <DocsCode>MeterIndicator</DocsCode> fills it.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Examples">
        <DocsExample
          file="ui-sdk-meter/context-window"
          title="Context window"
          description={
            <>
              The meter follows your state. Here the variant turns to warning at
              80% and destructive at 95%, and <DocsCode>getValueLabel</DocsCode>{" "}
              reads the exact token count.
            </>
          }
        >
          <UiSdkMeterContextWindow />
        </DocsExample>
        <DocsExample
          file="ui-sdk-meter/thresholds"
          title="Thresholds"
          description={
            <>
              <DocsCode>variant</DocsCode> is <DocsCode>default</DocsCode>,{" "}
              <DocsCode>success</DocsCode>, <DocsCode>warning</DocsCode> or{" "}
              <DocsCode>destructive</DocsCode>. Pick it from the reading to flag
              quotas that are nearly used up.
            </>
          }
        >
          <UiSdkMeterThresholds />
        </DocsExample>
        <DocsExample
          file="ui-sdk-meter/range"
          title="Min and max"
          description={
            <>
              <DocsCode>min</DocsCode> and <DocsCode>max</DocsCode> default to 0
              and 100. A value of 720 between 300 and 850 fills about 76% of the
              track, and a decimal format keeps the number as 720.
            </>
          }
        >
          <UiSdkMeterRange />
        </DocsExample>
        <DocsExample
          file="ui-sdk-meter/format"
          title="Format and locale"
          description={
            <>
              <DocsCode>format</DocsCode> takes{" "}
              <DocsCode>Intl.NumberFormat</DocsCode> options for units and
              currency, or a function for your own text.{" "}
              <DocsCode>locale</DocsCode> sets digits and separators.
            </>
          }
        >
          <UiSdkMeterFormat />
        </DocsExample>
        <DocsExample
          file="ui-sdk-meter/value-label"
          title="Value label"
          description={
            <>
              <DocsCode>getValueLabel</DocsCode> gives screen readers more than
              the visible number, while the value shows compact text.
            </>
          }
        >
          <UiSdkMeterValueLabel />
        </DocsExample>
        <DocsExample
          file="ui-sdk-meter/sizes"
          title="Sizes"
          description={
            <>
              <DocsCode>size</DocsCode> is <DocsCode>sm</DocsCode>,{" "}
              <DocsCode>default</DocsCode> or <DocsCode>lg</DocsCode>, and sets
              the track’s height.
            </>
          }
        >
          <UiSdkMeterSizes />
        </DocsExample>
        <DocsExample
          file="ui-sdk-meter/rtl"
          title="Right to left"
          description={
            <>
              Inside <DocsCode>dir="rtl"</DocsCode>, the track fills from the
              right.
            </>
          }
        >
          <UiSdkMeterRtl />
        </DocsExample>
      </DocsSection>

      <DocsSection title="Styling by state">
        <DocsParagraph>
          Every part’s <DocsCode>className</DocsCode> can be a function of the
          meter’s state, which holds the <DocsCode>value</DocsCode> and its{" "}
          <DocsCode>percent</DocsCode> of the range. The indicator reads its
          color from <DocsCode>--meter-color</DocsCode>, so a class that sets it
          recolors the bar.
        </DocsParagraph>
        <DocsCodeBlock code={stateCode} />
      </DocsSection>

      <DocsSection title="Agents">
        <DocsParagraph>
          An agent connected through the{" "}
          <Link href="/docs/ui-sdk-agents">agent bridge</Link> reads a meter in{" "}
          <DocsCode>snapshot()</DocsCode> with its label, value,{" "}
          <DocsCode>min</DocsCode> and <DocsCode>max</DocsCode>, so it can tell
          how much of a quota is left. A meter has no actions, and unlike most
          components, its value reads as a number.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Server rendering">
        <DocsParagraph>
          The meter, its label, its value text and the fill render on the
          server. The root carries <DocsCode>--meter-value</DocsCode> and the
          indicator its inline width, so the bar is already filled before the
          page hydrates. Until then the value is formatted in English, and after
          it reads the page’s <DocsCode>lang</DocsCode> unless you pass{" "}
          <DocsCode>locale</DocsCode>.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Accessibility">
        <DocsParagraph>
          The root has the <DocsCode>meter</DocsCode> role with its range and
          formatted value. <DocsCode>aria-valuenow</DocsCode> clamps a value
          past the ends to the nearest end. The state keeps it as you passed it,
          and so does the text from a custom <DocsCode>format</DocsCode> or{" "}
          <DocsCode>getValueLabel</DocsCode>. Name it with{" "}
          <DocsCode>MeterLabel</DocsCode> or <DocsCode>aria-label</DocsCode>,
          and use <DocsCode>getValueLabel</DocsCode> when the number needs
          context, like “750 of 1000 requests”.
        </DocsParagraph>
        <DocsParagraph>
          Color alone doesn’t carry meaning: keep the value text when a variant
          flags a nearly full quota. The fill only animates when motion is
          allowed, and in forced colors mode it uses the system highlight color
          on a bordered track.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="API reference">
        <DocsParagraph>
          Each part wraps the UI SDK part of the same name and accepts all of
          its props, including <DocsCode>render</DocsCode> and a{" "}
          <DocsCode>className</DocsCode> that can be a function of the part’s
          state.
        </DocsParagraph>
        <DocsSection title="Meter" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "value",
                type: "number",
                description:
                  "The reading. Past min or max, the fill, percent and aria-valuenow are clamped.",
              },
              { name: "min", type: "number", default: "0" },
              { name: "max", type: "number", default: "100" },
              {
                name: "format",
                type: "Intl.NumberFormatOptions | (value: number) => string",
                default: '{ style: "percent" }',
                description:
                  "How the value reads. A percent format shows its share of the range, any other format the value itself.",
              },
              {
                name: "locale",
                type: "string",
                description:
                  "The locale the value is formatted in. Defaults to the page's lang once the page is interactive.",
              },
              {
                name: "getValueLabel",
                type: "(value: number, details) => string",
                description:
                  "What screen readers hear for the value. details holds formatted, percent, min and max.",
              },
              {
                name: "size",
                type: '"sm" | "default" | "lg"',
                default: '"default"',
              },
              {
                name: "variant",
                type: '"default" | "success" | "warning" | "destructive"',
                default: '"default"',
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
                name: 'data-slot="meter"',
                description: "Target the meter in CSS.",
              },
              {
                name: "data-size",
                description: "The size: sm, default or lg.",
              },
              {
                name: "data-variant",
                description:
                  "The variant: default, success, warning or destructive.",
              },
              {
                name: "--meter-value",
                description:
                  "Where the value sits between min and max, as a percentage like 40%.",
              },
              {
                name: "--meter-color",
                description: "The fill color, set by variant.",
              },
              {
                name: "--meter-track",
                description: "The track’s height, set by size.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="MeterLabel" level={3}>
          <DocsPropsTable
            props={[
              { name: "children", type: "ReactNode" },
              { name: "render", type: renderType },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="meter-label"',
                description: "Target the label in CSS.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="MeterValue" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "children",
                type: "ReactNode | (state) => ReactNode",
                description:
                  "Replaces the formatted value. Without children it shows state.text.",
              },
              { name: "render", type: renderType },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="meter-value"',
                description: "Target the value text in CSS.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="MeterTrack" level={3}>
          <DocsPropsTable props={[{ name: "render", type: renderType }]} />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="meter-track"',
                description: "Target the track in CSS.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="MeterIndicator" level={3}>
          <DocsPropsTable props={[{ name: "render", type: renderType }]} />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="meter-indicator"',
                description:
                  "Target the fill in CSS. Its width is set inline from the value.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="State" level={3}>
          <DocsParagraph>
            What render functions, state-based class names and slots receive.
            Every part gets the same state.
          </DocsParagraph>
          <DocsAttributesTable
            label="Meter"
            attributes={[
              {
                name: "value: number",
                description: "The value, as given.",
              },
              {
                name: "percent: number",
                description: (
                  <>
                    Where the value sits between <DocsCode>min</DocsCode> and{" "}
                    <DocsCode>max</DocsCode>, from 0 to 100.
                  </>
                ),
              },
            ]}
          />
          <DocsAttributesTable
            label="MeterValue"
            attributes={[
              {
                name: "text: string",
                description: "The formatted value, like “40%”.",
              },
            ]}
          />
        </DocsSection>
      </DocsSection>
    </DocsComponentPage>
  )
}

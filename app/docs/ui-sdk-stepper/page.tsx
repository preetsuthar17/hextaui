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
import { UiSdkStepperCompact } from "@/components/examples/ui-sdk-stepper/compact"
import { UiSdkStepperControlled } from "@/components/examples/ui-sdk-stepper/controlled"
import { UiSdkStepperDemo } from "@/components/examples/ui-sdk-stepper/demo"
import { UiSdkStepperIcons } from "@/components/examples/ui-sdk-stepper/icons"
import { UiSdkStepperNonLinear } from "@/components/examples/ui-sdk-stepper/non-linear"
import { UiSdkStepperRtl } from "@/components/examples/ui-sdk-stepper/rtl"
import { UiSdkStepperValidation } from "@/components/examples/ui-sdk-stepper/validation"
import { UiSdkStepperVertical } from "@/components/examples/ui-sdk-stepper/vertical"
import { getDocsComponentMetadata } from "@/lib/docs-metadata"

export const metadata = getDocsComponentMetadata("ui-sdk-stepper")

const layerCode = `@layer ui-sdk;

@import "tailwindcss";`

const importCode = `import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperNext,
  StepperPanel,
  StepperPrevious,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/components/ui/ui-sdk-stepper"`

const usageCode = `<Stepper aria-label="Checkout">
  <StepperList>
    <StepperItem value="address">
      <StepperTrigger>
        <StepperIndicator>1</StepperIndicator>
      </StepperTrigger>
      <StepperTitle>Address</StepperTitle>
      <StepperDescription>Where it ships</StepperDescription>
      <StepperSeparator />
    </StepperItem>
    <StepperItem value="payment">
      <StepperTrigger>
        <StepperIndicator>2</StepperIndicator>
      </StepperTrigger>
      <StepperTitle>Payment</StepperTitle>
    </StepperItem>
  </StepperList>
  <StepperPanel value="address">Enter the shipping address.</StepperPanel>
  <StepperPanel value="payment">Add a card.</StepperPanel>
  <StepperPrevious>Back</StepperPrevious>
  <StepperNext>Next</StepperNext>
</Stepper>`

const compositionCode = `Stepper
├── StepperList
│   └── StepperItem
│       ├── StepperTrigger
│       │   └── StepperIndicator
│       ├── StepperTitle
│       ├── StepperDescription
│       └── StepperSeparator
├── StepperPanel
├── StepperPrevious
└── StepperNext`

const controllerCode = `const [stepper] = React.useState(() => createStepperController())

<Stepper controller={stepper}>…</Stepper>

stepper.setValue("invite")
stepper.next()`

const changeDetailsCode = `<Stepper
  onValueChange={(value, details) => {
    if (value !== "address" && !addressValid) {
      details.cancel()
    }
  }}
>`

const renderType = "ReactElement | (props, state) => ReactElement"

const itemAttributes = [
  {
    name: "data-complete",
    description: "On a step before the current one, or one marked completed.",
  },
  { name: "data-current", description: "On the current step." },
  {
    name: "data-upcoming",
    description: "On a step after the current one that isn’t completed.",
  },
  {
    name: "data-disabled",
    description:
      "On a step that can’t be chosen now: disabled, or out of reach in a linear stepper.",
  },
  {
    name: "data-orientation",
    description: "Which way the steps run: horizontal or vertical.",
  },
]

const itemState = [
  {
    name: 'status: "complete" | "current" | "upcoming"',
    description: "Where the step stands.",
  },
  {
    name: "disabled: boolean",
    description:
      "Whether the step can’t be chosen now: disabled, or out of reach in a linear stepper.",
  },
  {
    name: "orientation: StepperOrientation",
    description: "Which way the steps run.",
  },
]

export default function Page() {
  return (
    <DocsComponentPage slug="ui-sdk-stepper">
      <DocsExample file="ui-sdk-stepper/demo">
        <UiSdkStepperDemo />
      </DocsExample>

      <DocsInstall
        dependencies={[
          "@ui-sdk/react@0.1.0-beta.26",
          "@ui-sdk/core@0.1.0-beta.26",
          "@tabler/icons-react",
          "class-variance-authority",
          "cn",
        ]}
        files={["components/ui/ui-sdk-stepper.tsx", "components/ui/button.tsx"]}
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
          Use a stepper for a task split into steps, like a checkout, a sign up
          or a setup wizard. The first step is current unless you set{" "}
          <DocsCode>defaultValue</DocsCode>. Pass <DocsCode>value</DocsCode> and{" "}
          <DocsCode>onValueChange</DocsCode> to control it. For tabs people
          visit in any order, use <Link href="/docs/tabs">Tabs</Link>; for a
          record of what already happened, use{" "}
          <Link href="/docs/ui-sdk-timeline">Timeline</Link>.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Composition">
        <DocsCodeBlock code={compositionCode} lang="text" />
        <DocsParagraph>
          Each <DocsCode>StepperItem</DocsCode> takes a{" "}
          <DocsCode>value</DocsCode>, and the <DocsCode>StepperPanel</DocsCode>{" "}
          with the same value shows while that step is current. Every part
          inside an item is optional. <DocsCode>StepperIndicator</DocsCode>{" "}
          shows its children until the step is complete, then a check.{" "}
          <DocsCode>StepperSeparator</DocsCode> is the line to the next step, so
          leave it out of the last one.
        </DocsParagraph>
        <DocsParagraph>
          Put Back and Next after the list. On the server, parts before the list
          don’t know the steps yet, so they render as if there were none. Only
          the current panel is in the page; set <DocsCode>keepMounted</DocsCode>{" "}
          on a panel to keep it, hidden, so what people typed in it stays.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Examples">
        <DocsExample
          file="ui-sdk-stepper/validation"
          title="Validate a step"
          description={
            <>
              Call <DocsCode>details.cancel()</DocsCode> in{" "}
              <DocsCode>onValueChange</DocsCode> to keep people on a step until
              its fields are valid. The panels use{" "}
              <DocsCode>keepMounted</DocsCode>, so going back keeps what was
              typed.
            </>
          }
        >
          <UiSdkStepperValidation />
        </DocsExample>
        <DocsExample
          file="ui-sdk-stepper/vertical"
          title="Vertical, completed and disabled"
          description={
            <>
              <DocsCode>orientation="vertical"</DocsCode> stacks the steps.
              Workspace is <DocsCode>completed</DocsCode>, so a controller can
              jump to Invite; Billing is <DocsCode>disabled</DocsCode>, so Next
              stops before it.
            </>
          }
        >
          <UiSdkStepperVertical />
        </DocsExample>
        <DocsExample
          file="ui-sdk-stepper/non-linear"
          title="Non-linear"
          description={
            <>
              <DocsCode>{"linear={false}"}</DocsCode> lets people open any step
              in any order. Disabled steps stay out of reach.
            </>
          }
        >
          <UiSdkStepperNonLinear />
        </DocsExample>
        <DocsExample
          file="ui-sdk-stepper/controlled"
          title="Controlled"
          description={
            <>
              Keep the step in state with <DocsCode>value</DocsCode> and{" "}
              <DocsCode>onValueChange</DocsCode>. The reason says whether a
              step, Next or Back moved it.
            </>
          }
        >
          <UiSdkStepperControlled />
        </DocsExample>
        <DocsExample
          file="ui-sdk-stepper/icons"
          title="Icons"
          description="An icon in the indicator instead of a number, here for an agent’s plan. Finished steps still turn into a check."
        >
          <UiSdkStepperIcons />
        </DocsExample>
        <DocsExample
          file="ui-sdk-stepper/compact"
          title="Narrow widths"
          description="The steps read the list’s width, not the screen’s. Below 672px descriptions hide, and below 512px only the current step keeps its title on screen. Screen readers still hear every title."
        >
          <UiSdkStepperCompact />
        </DocsExample>
        <DocsExample
          file="ui-sdk-stepper/rtl"
          title="Right to left"
          description={
            <>
              Inside <DocsCode>dir="rtl"</DocsCode>, the steps run from the
              right and the Left and Right keys swap.
            </>
          }
        >
          <UiSdkStepperRtl />
        </DocsExample>
      </DocsSection>

      <DocsSection title="Linear steppers">
        <DocsParagraph>
          A stepper is linear by default: people reach every step before the
          current one and the next one, but not the steps further ahead. A step
          out of reach gets <DocsCode>aria-disabled</DocsCode> and stays
          focusable, so people still hear what’s ahead. Mark a step{" "}
          <DocsCode>completed</DocsCode> to let people jump past it, and{" "}
          <DocsCode>disabled</DocsCode> to keep it out of reach in any stepper.
          Next and Back skip disabled steps, and <DocsCode>loop</DocsCode> sets
          whether the arrow keys wrap from the last step to the first.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Controller">
        <DocsParagraph>
          Create a controller with <DocsCode>createStepperController</DocsCode>{" "}
          to move the stepper from outside it, like a Skip button or a keyboard
          shortcut. Its reads return <DocsCode>undefined</DocsCode> until the
          stepper mounts.
        </DocsParagraph>
        <DocsCodeBlock code={controllerCode} />
        <DocsAttributesTable
          label="Controller"
          attributes={[
            {
              name: "getValue()",
              description:
                "The current step’s value, or null while the first step is current by default.",
            },
            {
              name: "setValue(value, options?)",
              description:
                "Makes a step current. Disabled steps, steps out of reach in a linear stepper and unknown values never do. Returns false when nothing changed.",
            },
            {
              name: "next(options?)",
              description:
                "Moves to the next enabled step. Returns false at the last one or when canceled.",
            },
            {
              name: "previous(options?)",
              description:
                "Moves to the previous enabled step. Returns false at the first one or when canceled.",
            },
            {
              name: "focus()",
              description:
                "Moves focus to the step that holds the tab stop, the current one unless focus moved.",
            },
          ]}
        />
      </DocsSection>

      <DocsSection title="Change details">
        <DocsParagraph>
          Every change goes through <DocsCode>onValueChange</DocsCode> first,
          with the new value and a details object. Call{" "}
          <DocsCode>details.cancel()</DocsCode> to stop it.
        </DocsParagraph>
        <DocsCodeBlock code={changeDetailsCode} />
        <DocsAttributesTable
          label="Reasons"
          attributes={[
            { name: "item-press", description: "A person chose a step." },
            { name: "next-press", description: "Next was pressed." },
            { name: "previous-press", description: "Back was pressed." },
            {
              name: "item-removed",
              description: "The current step left the page.",
            },
            {
              name: "imperative",
              description: "A controller or an agent moved it.",
            },
          ]}
        />
        <DocsParagraph>
          <DocsCode>details.source</DocsCode> is <DocsCode>"agent"</DocsCode>{" "}
          when an AI agent made the change, and{" "}
          <DocsCode>details.event</DocsCode> holds the DOM event for a press.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Agents">
        <DocsParagraph>
          An agent connected through the{" "}
          <Link href="/docs/ui-sdk-agents">agent bridge</Link> sees a stepper
          with its label, the current value and each step’s value and title. It
          can call <DocsCode>setValue</DocsCode>, which follows the same rules
          as a person: a linear stepper only lets it reach the next step, and
          your <DocsCode>onValueChange</DocsCode> can cancel the move. The
          indicator is hidden from the bridge and from screen readers, so steps
          read as “Address” rather than “1”.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Server rendering">
        <DocsParagraph>
          The list, every step with its status and the current panel render on
          the server, so the page shows the right step before it hydrates. Back
          and Next placed after the list are disabled correctly on the server
          too. Only the root’s <DocsCode>hasNext</DocsCode> and{" "}
          <DocsCode>hasPrevious</DocsCode> state are false there, because the
          root renders before its steps.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Keyboard">
        <DocsKeyboardTable
          keys={[
            {
              keys: ["ArrowRight", "ArrowLeft"],
              description: "Move focus between steps in a horizontal stepper.",
            },
            {
              keys: ["ArrowDown", "ArrowUp"],
              description: "Move focus between steps in a vertical stepper.",
            },
            {
              keys: ["Home", "End"],
              description: "Focus the first or last step.",
            },
            {
              keys: ["Enter", "Space"],
              description: "Make the focused step current, if it’s in reach.",
            },
          ]}
        />
        <DocsParagraph>
          The steps have one tab stop, which enters on the current step. In
          right-to-left text, Left and Right swap.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Accessibility">
        <DocsParagraph>
          The stepper is a <DocsCode>group</DocsCode> named with{" "}
          <DocsCode>aria-label</DocsCode>. Its steps are a list, each holding a
          button named by its title and described by its description. The
          current step has <DocsCode>aria-current="step"</DocsCode>, and its
          panel is labelled by the step’s title. Steps out of reach, and Back or
          Next with nowhere to go, have <DocsCode>aria-disabled</DocsCode>.
        </DocsParagraph>
        <DocsParagraph>
          The whole step, title included, is the button’s hit area. Status
          doesn’t rely on color alone: finished steps show a check, and the
          current step has a ring. In forced colors mode the indicator uses the
          system highlight color.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="API reference">
        <DocsParagraph>
          Each part wraps the UI SDK part of the same name and accepts all of
          its props, including <DocsCode>render</DocsCode> and a{" "}
          <DocsCode>className</DocsCode> that can be a function of the part’s
          state.
        </DocsParagraph>
        <DocsSection title="Stepper" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "value",
                type: "string | null",
                description:
                  "The current step. null makes the first step current.",
              },
              {
                name: "defaultValue",
                type: "string | null",
                description:
                  "The step current at first, when uncontrolled. Defaults to the first step.",
              },
              {
                name: "onValueChange",
                type: "(value, details) => void",
                description:
                  "Runs before the step changes. details.cancel() stops it.",
              },
              {
                name: "orientation",
                type: '"horizontal" | "vertical"',
                default: '"horizontal"',
              },
              {
                name: "linear",
                type: "boolean",
                default: "true",
                description:
                  "Whether people go forward one step at a time, or past completed steps.",
              },
              {
                name: "loop",
                type: "boolean",
                default: "true",
                description:
                  "Whether the arrow keys wrap from the last step to the first.",
              },
              {
                name: "controller",
                type: "StepperController",
                description: "Created with createStepperController().",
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
                name: 'data-slot="stepper"',
                description: "Target the stepper in CSS.",
              },
              {
                name: "data-orientation",
                description: "Which way the steps run.",
              },
              {
                name: "--stepper-indicator",
                description:
                  "The indicator’s size, 28px. The vertical layout lines up with it.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="StepperList" level={3}>
          <DocsPropsTable props={[{ name: "render", type: renderType }]} />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="stepper-list"',
                description:
                  "Target the list, an <ol>. It’s the container the narrow layouts measure.",
              },
              {
                name: "data-orientation",
                description: "Which way the steps run.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="StepperItem" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "value",
                type: "string",
                description: "Names the step. Required.",
              },
              {
                name: "completed",
                type: "boolean",
                default: "false",
                description:
                  "Marks a step ahead as done, which a linear stepper lets people jump past.",
              },
              {
                name: "disabled",
                type: "boolean",
                default: "false",
                description:
                  "Keeps the step out of reach. Next and Back skip it.",
              },
              { name: "render", type: renderType },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="stepper-item"',
                description: "Target a step, an <li>.",
              },
              ...itemAttributes,
            ]}
          />
        </DocsSection>
        <DocsSection title="StepperTrigger" level={3}>
          <DocsPropsTable props={[{ name: "render", type: renderType }]} />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="stepper-trigger"',
                description:
                  "Target the step’s button. Its hit area covers the whole step.",
              },
              ...itemAttributes,
            ]}
          />
        </DocsSection>
        <DocsSection title="StepperIndicator" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "children",
                type: "ReactNode | (state) => ReactNode",
                description:
                  "A number or an icon, shown until the step is complete.",
              },
              { name: "render", type: renderType },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="stepper-indicator"',
                description:
                  "Target the circle. It’s hidden from screen readers and agents.",
              },
              ...itemAttributes,
            ]}
          />
        </DocsSection>
        <DocsSection title="StepperTitle" level={3}>
          <DocsPropsTable props={[{ name: "render", type: renderType }]} />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="stepper-title"',
                description: "Target the title, which names the step.",
              },
              ...itemAttributes,
            ]}
          />
        </DocsSection>
        <DocsSection title="StepperDescription" level={3}>
          <DocsPropsTable props={[{ name: "render", type: renderType }]} />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="stepper-description"',
                description:
                  "Target the description, which describes the step.",
              },
              ...itemAttributes,
            ]}
          />
        </DocsSection>
        <DocsSection title="StepperSeparator" level={3}>
          <DocsPropsTable props={[{ name: "render", type: renderType }]} />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="stepper-separator"',
                description:
                  "Target the line to the next step. It fills once its step is complete.",
              },
              ...itemAttributes,
            ]}
          />
        </DocsSection>
        <DocsSection title="StepperPanel" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "value",
                type: "string",
                description: "The step this content belongs to. Required.",
              },
              {
                name: "keepMounted",
                type: "boolean",
                default: "false",
                description:
                  "Keeps the panel in the page, hidden, while its step isn’t current.",
              },
              { name: "render", type: renderType },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="stepper-panel"',
                description: "Target the panel.",
              },
              {
                name: "data-orientation",
                description: "Which way the steps run.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="StepperPrevious and StepperNext" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "variant",
                type: "Button variant",
                default: '"outline" / "default"',
              },
              { name: "size", type: "Button size", default: '"default"' },
              {
                name: "shape",
                type: '"default" | "pill"',
                default: '"default"',
              },
              { name: "render", type: renderType },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="stepper-previous" / "stepper-next"',
                description: "Target the buttons.",
              },
              {
                name: "data-disabled",
                description: "When there’s no step to move to.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="State" level={3}>
          <DocsParagraph>
            What render functions, state-based class names and slots receive,
            part by part.
          </DocsParagraph>
          <DocsAttributesTable
            label="Stepper"
            attributes={[
              {
                name: "value: string | null",
                description:
                  "The current step, or null while the first step is current by default.",
              },
              {
                name: "orientation: StepperOrientation",
                description: "Which way the steps run.",
              },
              {
                name: "hasNext: boolean",
                description:
                  "Whether there’s an enabled step after the current one. False on the server.",
              },
              {
                name: "hasPrevious: boolean",
                description:
                  "Whether there’s an enabled step before the current one. False on the server.",
              },
            ]}
          />
          <DocsAttributesTable
            label="StepperItem and the parts inside it"
            attributes={itemState}
          />
          <DocsAttributesTable
            label="StepperList and StepperPanel"
            attributes={[
              {
                name: "orientation: StepperOrientation",
                description: "Which way the steps run.",
              },
            ]}
          />
          <DocsAttributesTable
            label="StepperPrevious and StepperNext"
            attributes={[
              {
                name: "disabled: boolean",
                description:
                  "Whether there’s no enabled step before it (Previous) or after it (Next).",
              },
            ]}
          />
        </DocsSection>
      </DocsSection>
    </DocsComponentPage>
  )
}

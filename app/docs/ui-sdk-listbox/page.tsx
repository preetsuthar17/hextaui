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
import { UiSdkListboxController } from "@/components/examples/ui-sdk-listbox/controller"
import { UiSdkListboxDemo } from "@/components/examples/ui-sdk-listbox/demo"
import { UiSdkListboxFileList } from "@/components/examples/ui-sdk-listbox/file-list"
import { UiSdkListboxForm } from "@/components/examples/ui-sdk-listbox/form"
import { UiSdkListboxGroups } from "@/components/examples/ui-sdk-listbox/groups"
import { UiSdkListboxHorizontal } from "@/components/examples/ui-sdk-listbox/horizontal"
import { UiSdkListboxMultiple } from "@/components/examples/ui-sdk-listbox/multiple"
import { UiSdkListboxObjectValues } from "@/components/examples/ui-sdk-listbox/object-values"
import { UiSdkListboxReadOnly } from "@/components/examples/ui-sdk-listbox/read-only"
import { UiSdkListboxScrollable } from "@/components/examples/ui-sdk-listbox/scrollable"
import { UiSdkListboxVirtualFocus } from "@/components/examples/ui-sdk-listbox/virtual-focus"
import { getDocsComponentMetadata } from "@/lib/docs-metadata"

export const metadata = getDocsComponentMetadata("ui-sdk-listbox")

const layerCode = `@layer ui-sdk;

@import "tailwindcss";`

const importCode = `import {
  Listbox,
  ListboxItem,
  ListboxItemIndicator,
} from "@/components/ui/ui-sdk-listbox"`

const usageCode = `<Listbox aria-label="Toppings" defaultValue="basil">
  <ListboxItem value="basil">
    Basil
    <ListboxItemIndicator />
  </ListboxItem>
  <ListboxItem value="olive">
    Olive
    <ListboxItemIndicator />
  </ListboxItem>
</Listbox>`

const compositionCode = `Listbox
├── ListboxGroup
│   ├── ListboxGroupLabel
│   └── ListboxItem
│       ├── ListboxItemIcon
│       └── ListboxItemIndicator
└── ListboxSeparator`

const controllerCode = `const [listbox] = React.useState(() =>
  createListboxController<string, true>()
)

<Listbox multiple controller={listbox}>…</Listbox>

listbox.selectAll()
listbox.clear()`

const changeDetailsCode = `<Listbox
  onValueChange={(value, details) => {
    if (value === "deep" && !isPro) {
      details.cancel()
    }
  }}
>`

const renderType = "ReactElement | (props, state) => ReactElement"

export default function Page() {
  return (
    <DocsComponentPage slug="ui-sdk-listbox">
      <DocsExample file="ui-sdk-listbox/demo">
        <UiSdkListboxDemo />
      </DocsExample>

      <DocsInstall
        dependencies={[
          "@ui-sdk/react@0.1.0-beta.26",
          "@ui-sdk/core@0.1.0-beta.26",
          "@tabler/icons-react",
          "cn",
        ]}
        files={["components/ui/ui-sdk-listbox.tsx"]}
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
          Use a listbox when the choices should stay in view, like a model
          picker, the tools an agent may use or files to attach. It works like a
          native select with several visible rows, with typeahead and range
          selection. When the choices should hide behind a button, use{" "}
          <Link href="/docs/select">Select</Link>; for a handful of options in a
          row, use{" "}
          <Link href="/docs/ui-sdk-segmented-control">Segmented control</Link>.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Composition">
        <DocsCodeBlock code={compositionCode} lang="text" />
        <DocsParagraph>
          Name the list with <DocsCode>aria-label</DocsCode> or{" "}
          <DocsCode>aria-labelledby</DocsCode>, and give each option a unique{" "}
          <DocsCode>value</DocsCode>. <DocsCode>ListboxItemIndicator</DocsCode>{" "}
          shows a check when its option is selected; pass children to draw
          something else. <DocsCode>ListboxItemIcon</DocsCode> holds a leading
          icon, and options without one line up with those that have one.
        </DocsParagraph>
        <DocsParagraph>
          Keep buttons, search fields and empty messages outside the list: its
          contents should be options, groups and separators. When an option’s
          content isn’t plain text, set <DocsCode>label</DocsCode> to the text
          typeahead should find.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Examples">
        <DocsExample
          file="ui-sdk-listbox/multiple"
          title="Multiple"
          description={
            <>
              With <DocsCode>multiple</DocsCode>, the value is an array. Presses
              and Space toggle an option, Shift selects a range, and Ctrl or ⌘
              with A selects everything.
            </>
          }
        >
          <UiSdkListboxMultiple />
        </DocsExample>
        <DocsExample
          file="ui-sdk-listbox/file-list"
          title="Selection that follows focus"
          description={
            <>
              <DocsCode>activation="automatic"</DocsCode> makes a multiple list
              act like a file list: a press or an arrow replaces the selection,
              and Ctrl or ⌘ adds to it. A single list works this way by default.
            </>
          }
        >
          <UiSdkListboxFileList />
        </DocsExample>
        <DocsExample
          file="ui-sdk-listbox/groups"
          title="Groups"
          description={
            <>
              <DocsCode>ListboxGroup</DocsCode> and{" "}
              <DocsCode>ListboxGroupLabel</DocsCode> name a set of options.
              Arrow keys and ranges carry on across groups, and separators stay
              out of the accessibility tree.
            </>
          }
        >
          <UiSdkListboxGroups />
        </DocsExample>
        <DocsExample
          file="ui-sdk-listbox/horizontal"
          title="Horizontal"
          description={
            <>
              <DocsCode>orientation="horizontal"</DocsCode> moves with Left and
              Right, swapped in right-to-left text.{" "}
              <DocsCode>{"loop={false}"}</DocsCode> stops at the ends.
            </>
          }
        >
          <UiSdkListboxHorizontal />
        </DocsExample>
        <DocsExample
          file="ui-sdk-listbox/virtual-focus"
          title="Focus on the list"
          description={
            <>
              <DocsCode>virtualFocus</DocsCode> keeps focus on the list while
              the keys move a highlight, announced through{" "}
              <DocsCode>aria-activedescendant</DocsCode>. With{" "}
              <DocsCode>activation="manual"</DocsCode>, Space or Enter chooses
              the highlighted option, and <DocsCode>onHighlight</DocsCode>{" "}
              reports where it is.
            </>
          }
        >
          <UiSdkListboxVirtualFocus />
        </DocsExample>
        <DocsExample
          file="ui-sdk-listbox/form"
          title="Form"
          description={
            <>
              With <DocsCode>name</DocsCode>, the list submits one entry per
              selected value, even before the page hydrates.{" "}
              <DocsCode>required</DocsCode> blocks an empty submit, and Reset
              returns to <DocsCode>defaultValue</DocsCode>.
            </>
          }
        >
          <UiSdkListboxForm />
        </DocsExample>
        <DocsExample
          file="ui-sdk-listbox/object-values"
          title="Object values"
          description={
            <>
              Pass objects as values with <DocsCode>itemToValue</DocsCode> for
              their ID and <DocsCode>isItemEqualToValue</DocsCode> to match
              copies. <DocsCode>deselectable</DocsCode> lets a press on the
              selected plan clear it.
            </>
          }
        >
          <UiSdkListboxObjectValues />
        </DocsExample>
        <DocsExample
          file="ui-sdk-listbox/controller"
          title="Select all and clear"
          description="Select all, clear or focus the list from buttons outside it."
        >
          <UiSdkListboxController />
        </DocsExample>
        <DocsExample
          file="ui-sdk-listbox/scrollable"
          title="Scrollable"
          description={
            <>
              Give a long list a <DocsCode>max-h-*</DocsCode> class. It starts
              scrolled to the selected option without taking focus, and the keys
              keep the focused option in view without scrolling the page.
            </>
          }
        >
          <UiSdkListboxScrollable />
        </DocsExample>
        <DocsExample
          file="ui-sdk-listbox/read-only"
          title="Disabled and read-only"
          description={
            <>
              A <DocsCode>disabled</DocsCode> option can’t be chosen, and the
              keys skip it. A <DocsCode>readOnly</DocsCode> list can be browsed
              but not changed, and still submits its value.
            </>
          }
        >
          <UiSdkListboxReadOnly />
        </DocsExample>
      </DocsSection>

      <DocsSection title="Controller">
        <DocsParagraph>
          Create a controller with <DocsCode>createListboxController</DocsCode>{" "}
          to read and change the list from outside it. With{" "}
          <DocsCode>multiple</DocsCode>, pass{" "}
          <DocsCode>{"<string, true>"}</DocsCode> so the value is typed as an
          array. Reads return <DocsCode>undefined</DocsCode> until the list
          mounts.
        </DocsParagraph>
        <DocsCodeBlock code={controllerCode} />
        <DocsAttributesTable
          label="Controller"
          attributes={[
            { name: "getValue()", description: "The selected value." },
            {
              name: "setValue(value, options?)",
              description:
                "Selects a value, as a person would. A disabled or read-only list ignores it. Returns false when canceled or unchanged.",
            },
            {
              name: "clear(options?)",
              description: "Selects nothing: null, or [] with multiple.",
            },
            {
              name: "selectAll(options?)",
              description: "Selects every enabled option, with multiple.",
            },
            {
              name: "getHighlighted()",
              description:
                "The highlighted option’s value, or null while focus is outside the list.",
            },
            {
              name: "highlight(value)",
              description:
                "Highlights an option and scrolls it into view. While focus is outside, the option takes the tab stop instead.",
            },
            {
              name: "focus()",
              description:
                "Moves focus into the list, onto the option that holds its tab stop.",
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
            {
              name: "item-press",
              description: "A press, Space or Enter chose an option.",
            },
            {
              name: "list-navigation",
              description:
                "Keys that select as they move, typeahead, Shift ranges with arrows, or Ctrl or ⌘ with A.",
            },
            { name: "reset", description: "The form was reset." },
            {
              name: "restore",
              description: "The browser restored the value, like after Back.",
            },
            {
              name: "imperative",
              description: "A controller or an agent changed it.",
            },
          ]}
        />
        <DocsParagraph>
          <DocsCode>details.source</DocsCode> is <DocsCode>"agent"</DocsCode>{" "}
          when an AI agent made the change.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Agents">
        <DocsParagraph>
          An agent connected through the{" "}
          <Link href="/docs/ui-sdk-agents">agent bridge</Link> sees a listbox
          with its label, its value and every option by its text. It can call{" "}
          <DocsCode>setValue</DocsCode>, <DocsCode>clear</DocsCode> and{" "}
          <DocsCode>selectAll</DocsCode>, and your{" "}
          <DocsCode>onValueChange</DocsCode> can cancel any of them. Icons and
          the check are hidden from it, so “Fast” reads as “Fast”.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Server rendering">
        <DocsParagraph>
          The options, the selection and the hidden inputs for{" "}
          <DocsCode>name</DocsCode> render on the server, so a form can submit
          before the page hydrates. A scrollable list scrolls to the selected
          option once it’s interactive.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Keyboard">
        <DocsKeyboardTable
          keys={[
            {
              keys: ["ArrowDown", "ArrowUp"],
              description:
                "Move between options, or Left and Right when horizontal. By default, a single list selects as it moves.",
            },
            {
              keys: ["Home", "End"],
              description: "Move to the first or last option.",
            },
            {
              keys: ["PageDown", "PageUp"],
              description: "Move ten options.",
            },
            {
              keys: ["Space", "Enter"],
              description:
                "Choose the focused option, or toggle it with multiple.",
            },
            {
              keys: ["Shift", "ArrowDown"],
              description:
                "With multiple, extend the selection. Shift with a press or Space selects a range.",
            },
            {
              keys: ["Control", "A"],
              description:
                "With multiple, select every enabled option, then clear them. ⌘ on a Mac.",
            },
            {
              keys: ["a–z"],
              description:
                "Jump to the next option that starts with the typed text.",
            },
          ]}
        />
        <DocsParagraph>
          The list is one tab stop. Tab returns to the option focused last, then
          falls back to the first selected or enabled one. Escape leaves the
          selection alone and reaches a dialog around the list.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Accessibility">
        <DocsParagraph>
          The list follows the WAI-ARIA listbox pattern. Options take real focus
          with one roving tab stop, or stay put with{" "}
          <DocsCode>virtualFocus</DocsCode>, and every option says whether it’s
          selected. Taps toggle where clicks replace, since touch has no
          modifier keys.
        </DocsParagraph>
        <DocsParagraph>
          The selected option is raised on the list with a check, so the
          selection doesn’t rely on color alone. Options are 44px tall on touch
          screens, and forced colors mode outlines the selection.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="API reference">
        <DocsParagraph>
          Each part wraps the UI SDK part of the same name and accepts all of
          its props, including <DocsCode>render</DocsCode> and a{" "}
          <DocsCode>className</DocsCode> that can be a function of the part’s
          state.
        </DocsParagraph>
        <DocsSection title="Listbox" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "value",
                type: "T | T[] | null",
                description: "The selected value, or values with multiple.",
              },
              {
                name: "defaultValue",
                type: "T | T[] | null",
                description:
                  "The value at first, when uncontrolled. A form reset returns to it.",
              },
              {
                name: "onValueChange",
                type: "(value, details) => void",
                description:
                  "Runs before the value changes. details.cancel() stops it.",
              },
              {
                name: "multiple",
                type: "boolean",
                default: "false",
                description: "Whether several options can be selected.",
              },
              {
                name: "activation",
                type: '"automatic" | "manual"',
                description:
                  "Whether the selection follows focus. Automatic by default for a single list, manual for multiple.",
              },
              {
                name: "deselectable",
                type: "boolean",
                default: "false",
                description:
                  "Whether pressing the selected option of a single list clears it.",
              },
              {
                name: "orientation",
                type: '"vertical" | "horizontal"',
                default: '"vertical"',
              },
              {
                name: "loop",
                type: "boolean",
                default: "true",
                description: "Whether the arrow keys wrap at the ends.",
              },
              {
                name: "virtualFocus",
                type: "boolean",
                default: "false",
                description:
                  "Keeps focus on the list, which points at the highlight with aria-activedescendant.",
              },
              {
                name: "keepInView",
                type: "boolean",
                default: "true",
                description:
                  "Whether the list scrolls the focused and selected options into view.",
              },
              {
                name: "items",
                type: "ListData<T>",
                description:
                  "The options as data, rendered for you, for large or virtualized lists.",
              },
              {
                name: "itemToValue",
                type: "(value: T) => string",
                description:
                  "The string an object value is identified and submitted by.",
              },
              {
                name: "isItemEqualToValue",
                type: "(itemValue: T, value: T) => boolean",
                description:
                  "Matches object values that aren’t the same object.",
              },
              {
                name: "onHighlight",
                type: "(value, details) => void",
                description:
                  "Runs when focus moves to another option, with its index.",
              },
              { name: "disabled", type: "boolean", default: "false" },
              { name: "readOnly", type: "boolean", default: "false" },
              { name: "required", type: "boolean", default: "false" },
              {
                name: "name",
                type: "string",
                description: "The name the value submits under.",
              },
              {
                name: "form",
                type: "string",
                description: "The ID of a form outside the list to belong to.",
              },
              {
                name: "controller",
                type: "ListboxController",
                description: "Created with createListboxController().",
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
                name: 'data-slot="listbox"',
                description: "Target the list in CSS.",
              },
              {
                name: "data-orientation",
                description: "Which arrow keys move: vertical or horizontal.",
              },
              {
                name: "data-disabled",
                description: "When disabled, by itself or a <fieldset>.",
              },
              { name: "data-readonly", description: "When read-only." },
              { name: "data-required", description: "When required." },
              {
                name: "data-modality",
                description: "keyboard or pointer, for focus styles.",
              },
              {
                name: "data-has-icons",
                description:
                  "While any option holds an icon, so the others can line up.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="ListboxItem" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "value",
                type: "T",
                description:
                  "What the value becomes when the option is chosen. Required.",
              },
              {
                name: "label",
                type: "string",
                description:
                  "The text typeahead finds, when the content isn’t plain text.",
              },
              { name: "disabled", type: "boolean", default: "false" },
              {
                name: "index",
                type: "number",
                description:
                  "The option’s position among all options, for virtualized lists.",
              },
              { name: "render", type: renderType },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="listbox-item"',
                description: "Target an option in CSS.",
              },
              { name: "data-selected", description: "When selected." },
              { name: "data-highlighted", description: "When it has focus." },
              {
                name: "data-disabled",
                description:
                  "When it can’t be chosen. It can still be focused.",
              },
              { name: "data-has-icon", description: "While it holds an icon." },
            ]}
          />
        </DocsSection>
        <DocsSection title="ListboxItemIndicator" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "children",
                type: "ReactNode",
                default: "a check",
              },
              {
                name: "keepMounted",
                type: "boolean",
                default: "true",
                description:
                  "Keeps the indicator in the page while unselected, so it can fade in.",
              },
              { name: "render", type: renderType },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="listbox-item-indicator"',
                description: "Target the check in CSS.",
              },
              {
                name: "data-selected",
                description: "When its option is selected.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="ListboxItemIcon" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "mirror",
                type: "boolean",
                default: "false",
                description:
                  "Flips the icon in right-to-left text, for arrows and chevrons.",
              },
              { name: "render", type: renderType },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="listbox-item-icon"',
                description: "Target the icon in CSS.",
              },
              { name: "data-mirror", description: "With mirror." },
            ]}
          />
        </DocsSection>
        <DocsSection
          title="ListboxGroup, ListboxGroupLabel and ListboxSeparator"
          level={3}
        >
          <DocsPropsTable props={[{ name: "render", type: renderType }]} />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="listbox-group"',
                description: "Target a group, named by its label.",
              },
              {
                name: 'data-slot="listbox-group-label"',
                description: "Target a group’s label.",
              },
              {
                name: 'data-slot="listbox-separator"',
                description: "Target a separator, hidden from screen readers.",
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
            label="Listbox"
            attributes={[
              {
                name: "multiple: boolean | undefined",
                description: "Whether several options can be selected.",
              },
              {
                name: 'orientation: "vertical" | "horizontal"',
                description: "Which arrow keys move.",
              },
              {
                name: "disabled: boolean",
                description: "Whether the list is disabled.",
              },
              {
                name: "readOnly: boolean",
                description: "Whether it refuses changes.",
              },
              {
                name: "required: boolean",
                description: "Whether a value is required.",
              },
              {
                name: "items: ListData",
                description: "The data items, empty without items.",
              },
            ]}
          />
          <DocsAttributesTable
            label="ListboxItem"
            attributes={[
              {
                name: "highlighted: boolean",
                description: "Whether the option has focus.",
              },
              {
                name: "selected: boolean",
                description: "Whether it’s in the value.",
              },
              {
                name: "disabled: boolean",
                description: "Whether it can’t be chosen.",
              },
            ]}
          />
          <DocsAttributesTable
            label="ListboxItemIndicator"
            attributes={[
              {
                name: "selected: boolean",
                description: "Whether its option is selected.",
              },
            ]}
          />
          <DocsAttributesTable
            label="ListboxItemIcon"
            attributes={[
              {
                name: "mirror: boolean",
                description: "Whether it flips in right-to-left layouts.",
              },
            ]}
          />
        </DocsSection>
      </DocsSection>
    </DocsComponentPage>
  )
}

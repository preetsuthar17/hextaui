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
import { UiSdkColorPickerAlpha } from "@/components/examples/ui-sdk-color-picker/alpha"
import { UiSdkColorPickerChannels } from "@/components/examples/ui-sdk-color-picker/channels"
import { UiSdkColorPickerControlled } from "@/components/examples/ui-sdk-color-picker/controlled"
import { UiSdkColorPickerDemo } from "@/components/examples/ui-sdk-color-picker/demo"
import { UiSdkColorPickerDisabled } from "@/components/examples/ui-sdk-color-picker/disabled"
import { UiSdkColorPickerForm } from "@/components/examples/ui-sdk-color-picker/form"
import { UiSdkColorPickerInline } from "@/components/examples/ui-sdk-color-picker/inline"
import { UiSdkColorPickerOklch } from "@/components/examples/ui-sdk-color-picker/oklch"
import { UiSdkColorPickerReadOnly } from "@/components/examples/ui-sdk-color-picker/read-only"
import { UiSdkColorPickerRtl } from "@/components/examples/ui-sdk-color-picker/rtl"
import { UiSdkColorPickerVertical } from "@/components/examples/ui-sdk-color-picker/vertical"
import { getDocsComponentMetadata } from "@/lib/docs-metadata"

export const metadata = getDocsComponentMetadata("ui-sdk-color-picker")

const layerCode = `@layer ui-sdk;

@import "tailwindcss";`

const importCode = `import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSwatch,
} from "@/components/ui/ui-sdk-color-picker"`

const usageCode = `<ColorPicker aria-label="Brand color" defaultValue="#0ea5e9">
  <ColorPickerArea />
  <ColorPickerSlider channel="hue" />
  <ColorPickerSwatch />
  <ColorPickerInput aria-label="Hex" />
</ColorPicker>`

const compositionCode = `ColorPicker
├── ColorPickerArea
│   ├── ColorPickerAreaCanvas
│   └── ColorPickerAreaThumb
├── ColorPickerSlider
│   └── ColorPickerSliderThumb
├── ColorPickerSwatch
├── ColorPickerInput
├── ColorPickerChannelInput
├── ColorPickerEyeDropper
├── ColorPickerSwatches
│   └── ColorPickerSwatchItem
└── ColorPickerPopover
    ├── ColorPickerTrigger
    └── ColorPickerContent`

const renderType = "ReactElement | (props, state) => ReactElement"
const changeType = "(value: string, details: ChangeDetails) => void"

export default function Page() {
  return (
    <DocsComponentPage slug="ui-sdk-color-picker">
      <DocsExample file="ui-sdk-color-picker/demo">
        <UiSdkColorPickerDemo />
      </DocsExample>

      <DocsInstall
        dependencies={[
          "@ui-sdk/react@0.1.0-beta.26",
          "@ui-sdk/core@0.1.0-beta.26",
          "@tabler/icons-react",
          "cn",
        ]}
        files={["components/ui/ui-sdk-color-picker.tsx"]}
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
          The value is a CSS color string. Every part edits the same color, so
          use only the parts you need. <DocsCode>ColorPickerArea</DocsCode> and{" "}
          <DocsCode>ColorPickerSlider</DocsCode> render their thumb for you.
          Name the picker with <DocsCode>aria-label</DocsCode>, or with the
          label of a field around it.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Composition">
        <DocsCodeBlock code={compositionCode} lang="text" />
      </DocsSection>

      <DocsSection title="Examples">
        <DocsExample
          file="ui-sdk-color-picker/inline"
          title="Inline"
          description="Render the parts in place, without a popover, for a settings page or a sidebar."
        >
          <UiSdkColorPickerInline />
        </DocsExample>
        <DocsExample
          file="ui-sdk-color-picker/alpha"
          title="Alpha"
          description={
            <>
              A slider with <DocsCode>{'channel="alpha"'}</DocsCode> edits
              opacity. Its track and the swatch draw a checkerboard under the
              color, so a see-through color reads as see-through.
            </>
          }
        >
          <UiSdkColorPickerAlpha />
        </DocsExample>
        <DocsExample
          file="ui-sdk-color-picker/oklch"
          title="OKLCH"
          description={
            <>
              With <DocsCode>{'space="oklch"'}</DocsCode>, add{" "}
              <DocsCode>ColorPickerAreaCanvas</DocsCode> to paint the area.
              Colors outside the screen’s gamut stay clear, and a thumb dragged
              there settles on the closest color inside when you let go.
            </>
          }
        >
          <UiSdkColorPickerOklch />
        </DocsExample>
        <DocsExample
          file="ui-sdk-color-picker/channels"
          title="Presets and channels"
          description={
            <>
              <DocsCode>ColorPickerSwatches</DocsCode> is one tab stop with
              arrow keys between presets, and a preset stays selected however
              the value is written. <DocsCode>ColorPickerChannelInput</DocsCode>{" "}
              edits one channel as a number. The eyedropper hides itself in
              browsers that can’t pick from the screen.
            </>
          }
        >
          <UiSdkColorPickerChannels />
        </DocsExample>
        <DocsExample
          file="ui-sdk-color-picker/vertical"
          title="Vertical sliders"
          description={
            <>
              Set <DocsCode>{'orientation="vertical"'}</DocsCode> on a slider to
              stand it beside the area.
            </>
          }
        >
          <UiSdkColorPickerVertical />
        </DocsExample>
        <DocsExample
          file="ui-sdk-color-picker/controlled"
          title="Controlled"
          description={
            <>
              <DocsCode>onValueChange</DocsCode> runs on every step of a drag,
              and <DocsCode>onValueCommit</DocsCode> once when it ends, so save
              there. A controller from{" "}
              <DocsCode>createColorPickerController()</DocsCode> sets the color
              from anywhere.
            </>
          }
        >
          <UiSdkColorPickerControlled />
        </DocsExample>
        <DocsExample
          file="ui-sdk-color-picker/form"
          title="Form"
          description={
            <>
              A hidden input submits the value under <DocsCode>name</DocsCode>,
              and a form reset goes back to <DocsCode>defaultValue</DocsCode>.
            </>
          }
        >
          <UiSdkColorPickerForm />
        </DocsExample>
        <DocsExample
          file="ui-sdk-color-picker/disabled"
          title="Disabled"
          description="A disabled picker can’t be focused or changed, and submits nothing."
        >
          <UiSdkColorPickerDisabled />
        </DocsExample>
        <DocsExample
          file="ui-sdk-color-picker/read-only"
          title="Read-only"
          description={
            <>
              With <DocsCode>readOnly</DocsCode>, the thumbs stay focusable and
              the value is submitted, but drags, keys and typing leave the color
              alone.
            </>
          }
        >
          <UiSdkColorPickerReadOnly />
        </DocsExample>
        <DocsExample
          file="ui-sdk-color-picker/rtl"
          title="Right to left"
          description="UI SDK reads the direction from the page, so the area, the sliders and the arrow keys mirror. The inputs pick their own direction, so a hex value still reads left to right."
        >
          <UiSdkColorPickerRtl />
        </DocsExample>
      </DocsSection>

      <DocsSection title="Controller">
        <DocsParagraph>
          Create one with <DocsCode>createColorPickerController()</DocsCode> and
          pass it as <DocsCode>controller</DocsCode>.
        </DocsParagraph>
        <DocsParagraph>
          <DocsCode>setValue()</DocsCode> takes any CSS color and an optional{" "}
          <DocsCode>{"{ reason, event }"}</DocsCode>, runs the change callback
          like a drag, and returns <DocsCode>false</DocsCode> when the color
          can't be read or the change is canceled.
        </DocsParagraph>
        <DocsAttributesTable
          label="Method"
          attributes={[
            { name: "getValue()", description: "The value, as a CSS color." },
            {
              name: "setValue(value, options?)",
              description:
                "Sets the value from any CSS color, as a user would. Returns false for text that isn't one.",
            },
            {
              name: "focus()",
              description:
                "Moves focus to the area's thumb, or the first slider's.",
            },
          ]}
        />
      </DocsSection>
      <DocsSection title="Change details">
        <DocsParagraph>
          Change callbacks get the new value first, then{" "}
          <DocsCode>details</DocsCode>. <DocsCode>details.reason</DocsCode> says
          why it changed, <DocsCode>details.event</DocsCode> is the DOM event
          behind it, and <DocsCode>details.cancel()</DocsCode> stops the change.
          A controlled component ignores <DocsCode>cancel()</DocsCode>, since
          its next value comes from you.
        </DocsParagraph>
        <DocsParagraph>
          <DocsCode>details.source</DocsCode> says how it was caused:{" "}
          <DocsCode>mouse</DocsCode>, <DocsCode>touch</DocsCode>,{" "}
          <DocsCode>pen</DocsCode>, <DocsCode>keyboard</DocsCode>,{" "}
          <DocsCode>virtual</DocsCode>, <DocsCode>programmatic</DocsCode> or{" "}
          <DocsCode>agent</DocsCode>. Use it for analytics and focus choices,
          never to change behavior.
        </DocsParagraph>
        <DocsAttributesTable
          label="Reason"
          attributes={[
            {
              name: "track-press",
              description: (
                <>
                  A press on a slider's track or an area's surface moved the
                  nearest thumb there. Event: <DocsCode>PointerEvent</DocsCode>.
                </>
              ),
            },
            {
              name: "drag",
              description: (
                <>
                  A slider thumb or a resize handle was dragged, or an item was
                  dragged to a new place in a list. Event:{" "}
                  <DocsCode>PointerEvent</DocsCode>.
                </>
              ),
            },
            {
              name: "step-key",
              description: (
                <>
                  Arrow, Page Up, Page Down, Home or End stepped a slider or a
                  number input. Event: <DocsCode>KeyboardEvent</DocsCode>.
                </>
              ),
            },
            {
              name: "input-commit",
              description: (
                <>
                  Enter, or leaving a number input, committed what was typed: a
                  number input parses, clamps and snaps it to the step, and an
                  autocomplete closes its suggestions on it. Event:{" "}
                  <DocsCode>KeyboardEvent | FocusEvent</DocsCode>.
                </>
              ),
            },
            {
              name: "item-press",
              description: (
                <>
                  A member of a collection was chosen: a menu item, a tab, a
                  radio or a checkbox item. Event:{" "}
                  <DocsCode>MouseEvent | KeyboardEvent</DocsCode>.
                </>
              ),
            },
            { name: "reset", description: "A form reset." },
            {
              name: "restore",
              description:
                "The browser restored state, like after going back, or a saved value was read back from storage.",
            },
            {
              name: "imperative",
              description: (
                <>
                  A controller or <DocsCode>api</DocsCode> call.
                </>
              ),
            },
          ]}
        />
        <DocsAttributesTable
          label="Callback"
          attributes={[
            {
              name: "onValueChange",
              description: (
                <>
                  On <DocsCode>ColorPicker</DocsCode>, it gets{" "}
                  <DocsCode>(value, details)</DocsCode>: the new value, the
                  reason and <DocsCode>details.color</DocsCode>.
                </>
              ),
            },
            {
              name: "onValueCommit",
              description: (
                <>
                  On <DocsCode>ColorPicker</DocsCode>, it gets{" "}
                  <DocsCode>(value, details)</DocsCode>: the value once the
                  interaction ends, its reason and{" "}
                  <DocsCode>details.color</DocsCode>.
                </>
              ),
            },
          ]}
        />
      </DocsSection>
      <DocsSection title="Agents">
        <DocsParagraph>
          With the agent bridge from <DocsCode>@ui-sdk/react/agent</DocsCode>,
          an agent reads this component in <DocsCode>snapshot()</DocsCode> and
          changes it with <DocsCode>act()</DocsCode>. Each action goes through
          the same change callbacks as a person’s input, with{" "}
          <DocsCode>details.source</DocsCode> set to{" "}
          <DocsCode>{'"agent"'}</DocsCode>. The{" "}
          <Link href="/docs/ui-sdk-agents">agent bridge guide</Link> covers
          permissions, confirmation and WebMCP tools.
        </DocsParagraph>
        <DocsAttributesTable
          label="Action"
          attributes={[
            {
              name: "setValue",
              description:
                "Sets the value from any CSS color, as a user would. Returns false for text that isn't one.",
            },
          ]}
        />
      </DocsSection>
      <DocsSection title="Server rendering">
        <DocsParagraph>
          The trigger, its swatch and every ARIA attribute render on the server.
          The color is already written as{" "}
          <DocsCode>--color-picker-color</DocsCode> in the HTML, so the swatch
          shows the right color before the page hydrates.
        </DocsParagraph>
      </DocsSection>
      <DocsSection title="Keyboard">
        <DocsKeyboardTable
          keys={[
            {
              keys: ["←", "→", "↑", "↓"],
              description:
                "Moves a thumb one step. On the area, left and right move across, up and down move up and down.",
            },
            {
              keys: ["Shift + arrow"],
              description: "Moves ten steps.",
            },
            {
              keys: ["Page Up", "Page Down"],
              description:
                "Moves a tenth of the range, up the area or along a slider.",
            },
            {
              keys: ["Home", "End"],
              description: "Moves to the start or the end.",
            },
            {
              keys: ["Enter"],
              description:
                "Reads the text in the input, or picks the focused preset.",
            },
            {
              keys: ["Esc"],
              description:
                "Puts the input’s text back to the value, or closes the popover.",
            },
          ]}
        />
      </DocsSection>

      <DocsSection title="Accessibility">
        <DocsParagraph>
          No WAI-ARIA pattern covers a color picker, so UI SDK builds it from
          ones that do. The picker is a group. The area’s thumb and each slider
          thumb are sliders, and the area’s thumb names both of its channels,
          like “Saturation 76%, Brightness 96%”. The presets are a listbox, and
          each preset and the swatch are named by their color, like “vivid
          blue”.
        </DocsParagraph>
        <DocsParagraph>
          The trigger in the popover example says the current color in its name.
          Thumbs grow while you drag only when motion is allowed, and the
          checkerboard, rings and focus outlines switch to system colors in
          forced colors mode.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="API reference">
        <DocsParagraph>
          Each part wraps the UI SDK part of the same name and accepts all of
          its props, including <DocsCode>render</DocsCode> and a{" "}
          <DocsCode>className</DocsCode> that can be a function of the part’s
          state.
        </DocsParagraph>
        <DocsSection title="ColorPicker" level={3}>
          <DocsPropsTable
            props={[
              { name: "value", type: "string" },
              {
                name: "defaultValue",
                type: "string",
                default: '"black"',
              },
              {
                name: "onValueChange",
                type: changeType,
                description:
                  "Runs on every step of a drag, a key press, a typed color or a preset.",
              },
              {
                name: "onValueCommit",
                type: changeType,
                description: "Runs once when a drag, key or typed color ends.",
              },
              {
                name: "space",
                type: '"hsv" | "hsl" | "srgb" | "oklch"',
                default: '"hsv"',
                description: "Which channels the parts edit.",
              },
              {
                name: "format",
                type: "ColorFormat",
                description:
                  "How the value is written. Hex for hsv, the space’s own CSS syntax otherwise.",
              },
              {
                name: "gamut",
                type: '"srgb" | "p3" | false',
                default: '"srgb"',
              },
              { name: "disabled", type: "boolean", default: "false" },
              { name: "readOnly", type: "boolean", default: "false" },
              { name: "required", type: "boolean", default: "false" },
              { name: "name", type: "string" },
              { name: "form", type: "string" },
              {
                name: "controller",
                type: "ColorPickerController",
                description: "From createColorPickerController().",
              },
              { name: "render", type: renderType, default: "<div>" },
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
                name: 'data-slot="color-picker"',
                description: "Target the root in CSS.",
              },
              { name: "data-disabled", description: "Present when disabled." },
              { name: "data-readonly", description: "Present when read-only." },
              { name: "data-required", description: "Present when required." },
              {
                name: "data-out-of-gamut",
                description:
                  "Present on every part while a drag holds a color outside the gamut.",
              },
              {
                name: "--color-picker-color",
                description:
                  "The color as CSS. Thumbs and swatches fill with it.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="ColorPickerArea" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "x",
                type: "ColorChannel",
                description:
                  "The channel across. Saturation, red or chroma, by space.",
              },
              {
                name: "y",
                type: "ColorChannel",
                description:
                  "The channel up. Brightness, lightness or green, by space.",
              },
              {
                name: "children",
                type: "ReactNode",
                default: "<ColorPickerAreaThumb />",
              },
              { name: "render", type: renderType, default: "<div>" },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="color-picker-area"',
                description: "Target the area in CSS.",
              },
              {
                name: "--color-area-background",
                description:
                  "The gradients that draw the area. Unset where a canvas paints it.",
              },
              {
                name: "--color-picker-radius",
                description:
                  "The area’s corner radius. Set by ColorPickerContent so its corners are concentric.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="ColorPickerAreaThumb" level={3}>
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="color-picker-area-thumb"',
                description: "Target the thumb in CSS.",
              },
              {
                name: "--area-x",
                description: "Where the thumb is across the area, from 0 to 1.",
              },
              {
                name: "--area-y",
                description: "Where the thumb is up the area, from 0 to 1.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="ColorPickerSlider" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "channel",
                type: "ColorChannel",
                description: "Hue, or blue in sRGB, by default.",
              },
              {
                name: "orientation",
                type: '"horizontal" | "vertical"',
                default: '"horizontal"',
              },
              {
                name: "children",
                type: "ReactNode",
                default: "<ColorPickerSliderThumb />",
              },
              { name: "render", type: renderType, default: "<div>" },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="color-picker-slider"',
                description: "Target the slider in CSS.",
              },
              {
                name: "data-channel",
                description: "The channel it edits, like hue or alpha.",
              },
              {
                name: "data-orientation",
                description: "horizontal or vertical.",
              },
              {
                name: "--color-slider-background",
                description: "A gradient through the channel.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="ColorPickerChannelInput" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "channel",
                type: "ColorChannel",
                description:
                  "The channel to edit, in the units people read it in.",
              },
              { name: "render", type: renderType, default: "<input>" },
            ]}
          />
        </DocsSection>
        <DocsSection title="ColorPickerSwatchItem" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "value",
                type: "string",
                description: "Required. The preset’s color.",
              },
              { name: "render", type: renderType, default: "<button>" },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="color-picker-swatch-item"',
                description: "Target presets in CSS.",
              },
              {
                name: "data-selected",
                description: "Present while the value is this preset’s color.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="ColorPickerEyeDropper" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "children",
                type: "ReactNode",
                default: "<IconColorPicker />",
              },
              { name: "render", type: renderType, default: "<button>" },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: "data-unsupported",
                description:
                  "Present where the browser has no EyeDropper. The button is hidden then.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="ColorPickerContent" level={3}>
          <DocsParagraph>
            <DocsCode>ColorPickerPopover</DocsCode>,{" "}
            <DocsCode>ColorPickerTrigger</DocsCode> and{" "}
            <DocsCode>ColorPickerContent</DocsCode> wrap the UI SDK popover. The
            content opens in the browser’s top layer, so it needs no portal.
          </DocsParagraph>
          <DocsPropsTable
            props={[
              {
                name: "side",
                type: '"top" | "bottom" | "left" | "right" | "start" | "end"',
                default: '"bottom"',
              },
              {
                name: "align",
                type: '"start" | "center" | "end"',
                default: '"start"',
              },
              { name: "sideOffset", type: "number", default: "6" },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="popover-content"',
                description: "Set by UI SDK on the popup. Target it in CSS.",
              },
              {
                name: "data-starting-style",
                description: "Present while the popup animates in.",
              },
              {
                name: "data-ending-style",
                description: "Present while the popup animates out.",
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
            label="ColorPicker"
            attributes={[
              {
                name: "value: string",
                description: "The value, as a CSS color.",
              },
              {
                name: "color: Color",
                description:
                  "The color the parts show, in the picker's space. During a drag it can be outside the gamut.",
              },
              {
                name: "space: ColorPickerSpace",
                description: "The space the parts edit in.",
              },
              {
                name: "disabled: boolean",
                description: (
                  <>
                    Whether it's disabled, by itself or by a{" "}
                    <DocsCode>{"<fieldset>"}</DocsCode>.
                  </>
                ),
              },
              {
                name: "readOnly: boolean",
                description:
                  "Whether it's read-only: the parts stay focusable, but nothing changes the value.",
              },
              {
                name: "required: boolean",
                description: "Whether it's marked required.",
              },
              {
                name: "outOfGamut: boolean",
                description:
                  "Whether the color the parts show is outside the gamut, so the value is the closest one inside.",
              },
            ]}
          />
          <DocsAttributesTable
            label="ColorPickerArea, ColorPickerSlider and ColorPickerChannelInput"
            attributes={[
              {
                name: "value: string",
                description: "The value, as a CSS color.",
              },
              {
                name: "color: Color",
                description:
                  "The color the parts show, in the picker's space. During a drag it can be outside the gamut.",
              },
              {
                name: "space: ColorPickerSpace",
                description: "The space the parts edit in.",
              },
              {
                name: "disabled: boolean",
                description: (
                  <>
                    Whether it's disabled, by itself or by a{" "}
                    <DocsCode>{"<fieldset>"}</DocsCode>.
                  </>
                ),
              },
              {
                name: "readOnly: boolean",
                description:
                  "Whether it's read-only: the parts stay focusable, but nothing changes the value.",
              },
              {
                name: "required: boolean",
                description: "Whether it's marked required.",
              },
              {
                name: "outOfGamut: boolean",
                description:
                  "Whether the color the parts show is outside the gamut, so the value is the closest one inside.",
              },
              {
                name: "channel: ColorChannel",
                description: "The channel the slider edits.",
              },
              {
                name: "channelValue: number",
                description:
                  "The channel's value, in the units people read it in: degrees, percentages, 0 to 255 for red.",
              },
              {
                name: 'orientation: "horizontal" | "vertical"',
                description: "The slider's axis.",
              },
            ]}
          />
          <DocsAttributesTable
            label="ColorPickerSwatchItem"
            attributes={[
              {
                name: "selected: boolean",
                description:
                  "Whether the picker's color looks the same as this swatch's, whatever each is written in.",
              },
              {
                name: "disabled: boolean",
                description:
                  "Whether pressing it changes nothing, since the picker is disabled or read-only.",
              },
            ]}
          />
        </DocsSection>
      </DocsSection>
    </DocsComponentPage>
  )
}

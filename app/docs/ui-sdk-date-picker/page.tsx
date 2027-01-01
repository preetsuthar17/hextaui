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
import { UiSdkDatePickerController } from "@/components/examples/ui-sdk-date-picker/controller"
import { UiSdkDatePickerDemo } from "@/components/examples/ui-sdk-date-picker/demo"
import { UiSdkDatePickerDisabled } from "@/components/examples/ui-sdk-date-picker/disabled"
import { UiSdkDatePickerForm } from "@/components/examples/ui-sdk-date-picker/form"
import { UiSdkDatePickerLimits } from "@/components/examples/ui-sdk-date-picker/limits"
import { UiSdkDatePickerLocale } from "@/components/examples/ui-sdk-date-picker/locale"
import { UiSdkDatePickerPresets } from "@/components/examples/ui-sdk-date-picker/presets"
import { UiSdkDatePickerRange } from "@/components/examples/ui-sdk-date-picker/range"
import { UiSdkDatePickerRtl } from "@/components/examples/ui-sdk-date-picker/rtl"
import { getDocsComponentMetadata } from "@/lib/docs-metadata"

export const metadata = getDocsComponentMetadata("ui-sdk-date-picker")

const layerCode = `@layer ui-sdk;

@import "tailwindcss";`

const importCode = `import {
  DatePicker,
  DatePickerContent,
  DatePickerControl,
  DatePickerHint,
  DatePickerInput,
  DatePickerTrigger,
} from "@/components/ui/ui-sdk-date-picker"`

const usageCode = `<DatePicker defaultValue="2026-11-20">
  <DatePickerControl>
    <DatePickerInput aria-label="Due date" />
    <DatePickerTrigger />
  </DatePickerControl>
  <DatePickerHint />
  <DatePickerContent />
</DatePicker>`

const compositionCode = `DatePicker
├── DatePickerControl
│   ├── DatePickerInput
│   ├── DatePickerSeparator
│   ├── DatePickerClear
│   └── DatePickerTrigger
├── DatePickerHint
└── DatePickerContent
    ├── DatePickerPreset
    └── DatePickerCalendar
        ├── CalendarPrevious
        ├── CalendarHeading
        ├── CalendarNext
        └── CalendarGrid
            ├── CalendarWeekdays
            │   └── CalendarWeekday
            └── CalendarWeeks
                └── CalendarDay`

const renderType = "ReactElement | (props, state) => ReactElement"

export default function Page() {
  return (
    <DocsComponentPage slug="ui-sdk-date-picker">
      <DocsExample file="ui-sdk-date-picker/demo">
        <UiSdkDatePickerDemo />
      </DocsExample>

      <DocsInstall
        dependencies={[
          "@ui-sdk/react@0.1.0-beta.26",
          "@ui-sdk/core@0.1.0-beta.26",
          "@tabler/icons-react",
          "cn",
        ]}
        files={[
          "components/ui/ui-sdk-date-picker.tsx",
          "components/ui/button.tsx",
        ]}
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
          Values are ISO date strings like <DocsCode>2026-11-20</DocsCode>, with
          no time or time zone, so you don’t need a date library. People type in
          their own date order, like 11/20/2026 or 20.11.2026, and the field
          formats the date when they press Enter or leave it.{" "}
          <DocsCode>DatePickerContent</DocsCode> with no children renders a
          styled calendar.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Composition">
        <DocsCodeBlock code={compositionCode} lang="text" />
      </DocsSection>

      <DocsSection title="Examples">
        <DocsExample
          file="ui-sdk-date-picker/range"
          title="Range"
          description={
            <>
              With <DocsCode>{'mode="range"'}</DocsCode>, add a second input
              with <DocsCode>end</DocsCode>. The calendar stays open after the
              first date and closes after the second.{" "}
              <DocsCode>{"months={2}"}</DocsCode> shows two months side by side,
              stacked on small screens.
            </>
          }
        >
          <UiSdkDatePickerRange />
        </DocsExample>
        <DocsExample
          file="ui-sdk-date-picker/presets"
          title="Presets"
          description={
            <>
              A <DocsCode>DatePickerPreset</DocsCode> picks its{" "}
              <DocsCode>value</DocsCode> and closes the popup. It shows as
              pressed while its value is selected.
            </>
          }
        >
          <UiSdkDatePickerPresets />
        </DocsExample>
        <DocsExample
          file="ui-sdk-date-picker/limits"
          title="Min, max and unavailable dates"
          description={
            <>
              <DocsCode>min</DocsCode>, <DocsCode>max</DocsCode> and{" "}
              <DocsCode>unavailable</DocsCode> apply to typing and picking. Here
              weekends and two holidays can’t be picked, and a typed one is
              marked invalid.
            </>
          }
        >
          <UiSdkDatePickerLimits />
        </DocsExample>
        <DocsExample
          file="ui-sdk-date-picker/locale"
          title="Language"
          description={
            <>
              <DocsCode>locale</DocsCode> sets the typed format, the hint and
              the calendar’s names. Without it, the picker reads the page’s{" "}
              <DocsCode>lang</DocsCode>. The buttons have English names, so pass{" "}
              <DocsCode>aria-label</DocsCode> to translate them.
            </>
          }
        >
          <UiSdkDatePickerLocale />
        </DocsExample>
        <DocsExample
          file="ui-sdk-date-picker/form"
          title="Form"
          description={
            <>
              With a <DocsCode>name</DocsCode>, the date submits as an ISO
              string. <DocsCode>required</DocsCode> blocks an empty submit, text
              that isn’t a date blocks one too, and reset goes back to{" "}
              <DocsCode>defaultValue</DocsCode>.
            </>
          }
        >
          <UiSdkDatePickerForm />
        </DocsExample>
        <DocsExample
          file="ui-sdk-date-picker/controller"
          title="Controller"
          description={
            <>
              A controller from{" "}
              <DocsCode>createDatePickerController()</DocsCode> sets the date or
              opens the calendar from anywhere, and{" "}
              <DocsCode>onValueChange</DocsCode> reports each change. It works
              with a controlled <DocsCode>value</DocsCode> too, and the calendar
              turns to the month the controller picks.
            </>
          }
        >
          <UiSdkDatePickerController />
        </DocsExample>
        <DocsExample
          file="ui-sdk-date-picker/disabled"
          title="Disabled and read-only"
          description={
            <>
              <DocsCode>disabled</DocsCode> stops typing and opening.{" "}
              <DocsCode>readOnly</DocsCode> still opens the calendar so people
              can look, but nothing can change.
            </>
          }
        >
          <UiSdkDatePickerDisabled />
        </DocsExample>
        <DocsExample
          file="ui-sdk-date-picker/rtl"
          title="Right to left"
          description="With an Arabic locale inside dir=rtl, the field, the arrows and the calendar all run from the right."
        >
          <UiSdkDatePickerRtl />
        </DocsExample>
      </DocsSection>

      <DocsSection title="Controller">
        <DocsParagraph>
          Create one with <DocsCode>createDatePickerController()</DocsCode> and
          pass it as <DocsCode>controller</DocsCode>.
        </DocsParagraph>
        <DocsAttributesTable
          label="Method"
          attributes={[
            {
              name: "getValue()",
              description: (
                <>
                  The selected value: an ISO date, a{" "}
                  <DocsCode>[start, end]</DocsCode> range, or{" "}
                  <DocsCode>null</DocsCode>.
                </>
              ),
            },
            {
              name: "setValue(value, options?)",
              description: (
                <>
                  Selects a value. Returns false when canceled, unchanged,
                  disabled, read-only, or holding a date people can't pick, like
                  one past <DocsCode>max</DocsCode>.
                </>
              ),
            },
            {
              name: "clear(options?)",
              description:
                "Selects nothing, as the Clear part does. Returns false when canceled or unchanged.",
            },
            {
              name: "getMonth()",
              description: (
                <>
                  The first month the calendar shows, like{" "}
                  <DocsCode>"2026-10"</DocsCode>.
                </>
              ),
            },
            {
              name: "setMonth(month, options?)",
              description:
                "Shows a month first. Returns false when canceled or unchanged.",
            },
            {
              name: "previous(options?)",
              description:
                "Shows the months before, as the Previous part does.",
            },
            {
              name: "next(options?)",
              description: "Shows the months after, as the Next part does.",
            },
            {
              name: "focus(date?)",
              description:
                "Focuses a date in the open calendar, turning the months to show it, or the date with the tab stop.",
            },
            { name: "isOpen()", description: "Whether the popup is open." },
            {
              name: "setOpen(open, options?)",
              description:
                "Opens or closes the popup. Returns false when the change was canceled or it was already open or closed.",
            },
            {
              name: "open(options?)",
              description: (
                <>
                  Opens the popup, and resolves once it closes, with why and
                  how. Resolves exactly once and never rejects: on the next
                  close from any source, when <DocsCode>signal</DocsCode>{" "}
                  aborts, or with reason <DocsCode>"unmount"</DocsCode> when the
                  date picker leaves the page.
                </>
              ),
            },
            {
              name: "close(options?)",
              description:
                "Closes the popup. Returns false when the close was canceled or it was already closed.",
            },
            {
              name: "toggle(options?)",
              description:
                "Opens the popup if it's closed, and closes it if it's open. Returns false when the change was canceled.",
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
              name: "item-press",
              description: (
                <>
                  A member of a collection was chosen: a menu item, a tab, a
                  radio or a checkbox item. Event:{" "}
                  <DocsCode>MouseEvent | KeyboardEvent</DocsCode>.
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
              name: "clear-press",
              description: (
                <>
                  A Clear part was pressed, like on an input, a select or a
                  combobox. Event:{" "}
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
            {
              name: "imperative",
              description: (
                <>
                  A controller or <DocsCode>api</DocsCode> call.
                </>
              ),
            },
            {
              name: "trigger-press",
              description: (
                <>
                  Click, tap, Enter or Space on the part that opens, closes or
                  toggles. Arrow keys that open a menu or submenu count too. A
                  tap on a combobox's input that opens a sheet reports its{" "}
                  <DocsCode>touchend</DocsCode>. Event:{" "}
                  <DocsCode>MouseEvent | KeyboardEvent | TouchEvent</DocsCode>.
                </>
              ),
            },
            {
              name: "outside-press",
              description: (
                <>
                  A press outside the layer. Event:{" "}
                  <DocsCode>MouseEvent</DocsCode>.
                </>
              ),
            },
            {
              name: "escape-key",
              description: (
                <>
                  Escape, or a submenu's close key (ArrowLeft in left-to-right
                  layouts). Event: <DocsCode>KeyboardEvent</DocsCode>.
                </>
              ),
            },
            {
              name: "focus-out",
              description: (
                <>
                  Focus left the layer, or Tab moved it out. Event:{" "}
                  <DocsCode>KeyboardEvent | FocusEvent</DocsCode>.
                </>
              ),
            },
            {
              name: "window-blur",
              description: (
                <>
                  The window lost focus. Event: <DocsCode>FocusEvent</DocsCode>.
                </>
              ),
            },
            {
              name: "close-press",
              description: (
                <>
                  A Close part was pressed, or a form with{" "}
                  <DocsCode>method="dialog"</DocsCode> was submitted. Event:{" "}
                  <DocsCode>MouseEvent | KeyboardEvent | SubmitEvent</DocsCode>.
                </>
              ),
            },
            {
              name: "back",
              description: (
                <>
                  Going back: the Android back button or gesture, or Backspace
                  in an empty command input, which returns to the previous page.
                  Event: <DocsCode>Event</DocsCode>.
                </>
              ),
            },
            {
              name: "swipe",
              description: (
                <>
                  A swipe gesture: a finger, mouse or pen dragged it. Event:{" "}
                  <DocsCode>TouchEvent | PointerEvent</DocsCode>.
                </>
              ),
            },
            {
              name: "anchor-hidden",
              description:
                "The element the popup sits beside stopped rendering, like a trigger a breakpoint hides.",
            },
            {
              name: "outside-press",
              description: (
                <>
                  A press outside the layer. Event:{" "}
                  <DocsCode>MouseEvent</DocsCode>.
                </>
              ),
            },
            {
              name: "escape-key",
              description: (
                <>
                  Escape, or a submenu's close key (ArrowLeft in left-to-right
                  layouts). Event: <DocsCode>KeyboardEvent</DocsCode>.
                </>
              ),
            },
            {
              name: "back",
              description: (
                <>
                  Going back: the Android back button or gesture, or Backspace
                  in an empty command input, which returns to the previous page.
                  Event: <DocsCode>Event</DocsCode>.
                </>
              ),
            },
            {
              name: "swipe",
              description: (
                <>
                  A swipe gesture: a finger, mouse or pen dragged it. Event:{" "}
                  <DocsCode>TouchEvent | PointerEvent</DocsCode>.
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
                  On <DocsCode>DatePicker</DocsCode>, it gets{" "}
                  <DocsCode>(value, details)</DocsCode>: the new value, and the
                  reason.
                </>
              ),
            },
            {
              name: "onOpenChange",
              description: (
                <>
                  On <DocsCode>DatePicker</DocsCode>, it gets{" "}
                  <DocsCode>(open, details)</DocsCode>: whether the popup opens,
                  and the reason.
                </>
              ),
            },
            {
              name: "onMonthChange",
              description: (
                <>
                  On <DocsCode>DatePicker</DocsCode>, it gets{" "}
                  <DocsCode>(month, details)</DocsCode>: the calendar's new
                  first month, and the reason.
                </>
              ),
            },
            {
              name: "onDismissAttempt",
              description: (
                <>
                  On <DocsCode>DatePicker</DocsCode>, it gets{" "}
                  <DocsCode>{"({ reason, event })"}</DocsCode>, when a dismissal
                  was refused.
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
              name: "clear",
              description:
                "Selects nothing, as the Clear part does. Returns false when canceled or unchanged.",
            },
            {
              name: "next",
              description: "Shows the months after, as the Next part does.",
            },
            {
              name: "previous",
              description:
                "Shows the months before, as the Previous part does.",
            },
            {
              name: "setMonth",
              description:
                "Shows a month first. Returns false when canceled or unchanged.",
            },
            {
              name: "setOpen",
              description:
                "Opens or closes the popup. Returns false when the change was canceled or it was already open or closed.",
            },
            {
              name: "setValue",
              description: (
                <>
                  Selects a value. Returns false when canceled, unchanged,
                  disabled, read-only, or holding a date people can't pick, like
                  one past <DocsCode>max</DocsCode>.
                </>
              ),
            },
          ]}
        />
      </DocsSection>
      <DocsSection title="Server rendering">
        <DocsParagraph>
          The input, the trigger and their labels render on the server. The
          calendar only renders while it’s open. Since 0.1.0-beta.26, text typed
          before the page hydrates is kept.
        </DocsParagraph>
      </DocsSection>
      <DocsSection title="Keyboard">
        <DocsKeyboardTable
          keys={[
            {
              keys: ["Enter"],
              description:
                "In the input, reads the typed date. On a day, picks it.",
            },
            {
              keys: ["←", "→", "↑", "↓"],
              description: "Moves between days, or by a week up and down.",
            },
            {
              keys: ["Page Up", "Page Down"],
              description: "Moves a month back or forward.",
            },
            {
              keys: ["Home", "End"],
              description: "Moves to the start or end of the week.",
            },
            {
              keys: ["Esc"],
              description:
                "Cancels an unfinished range, or else closes the calendar.",
            },
          ]}
        />
      </DocsSection>

      <DocsSection title="Accessibility">
        <DocsParagraph>
          The calendar opens as a dialog with a grid of days, each named in
          full, like “Friday, November 20, 2026”. The hint describes the input,
          so screen readers hear the format to type. Text that isn’t a date sets{" "}
          <DocsCode>aria-invalid</DocsCode> and keeps the old value, and
          unavailable days stay focusable so keyboard users still hear them.
        </DocsParagraph>
        <DocsParagraph>
          The trigger, popup and arrows have English names. Pass{" "}
          <DocsCode>aria-label</DocsCode> to each to translate them. Inputs use
          a 16px font on touch screens so iOS doesn’t zoom, and the popup only
          scales in when motion is allowed.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="API reference">
        <DocsParagraph>
          Each part wraps the UI SDK part of the same name and accepts all of
          its props, including <DocsCode>render</DocsCode> and a{" "}
          <DocsCode>className</DocsCode> that can be a function of the part’s
          state. <DocsCode>DatePickerControl</DocsCode>,{" "}
          <DocsCode>DatePickerSeparator</DocsCode> and{" "}
          <DocsCode>DatePickerCalendar</DocsCode> are HextaUI layout parts.
        </DocsParagraph>
        <DocsSection title="DatePicker" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "mode",
                type: '"single" | "range"',
                default: '"single"',
              },
              {
                name: "value",
                type: "string | [string, string] | null",
              },
              {
                name: "defaultValue",
                type: "string | [string, string] | null",
              },
              { name: "onValueChange", type: "(value, details) => void" },
              { name: "min", type: "string" },
              { name: "max", type: "string" },
              {
                name: "unavailable",
                type: "DateMatchers",
                description:
                  "ISO dates, { from, to }, { weekday }, { before }, { after } or a function.",
              },
              { name: "months", type: "number", default: "1" },
              {
                name: "pageBy",
                type: '"month" | "page"',
                default: '"month"',
              },
              { name: "locale", type: "string" },
              { name: "weekStartsOn", type: "number" },
              {
                name: "weekdayFormat",
                type: '"narrow" | "short" | "long" | "two-letter"',
                description:
                  "How weekday headers are written: S, Sun, Sunday or Su.",
              },
              { name: "minDays", type: "number" },
              { name: "maxDays", type: "number" },
              { name: "closeOnSelect", type: "boolean", default: "true" },
              { name: "disabled", type: "boolean", default: "false" },
              { name: "readOnly", type: "boolean", default: "false" },
              { name: "name", type: "string" },
              { name: "startName", type: "string" },
              { name: "endName", type: "string" },
              { name: "required", type: "boolean", default: "false" },
              { name: "open", type: "boolean" },
              { name: "onOpenChange", type: "(open, details) => void" },
              {
                name: "controller",
                type: "DatePickerController",
                description: "From createDatePickerController().",
              },
              {
                name: "month",
                type: "string",
                description: (
                  <>
                    The first month shown, like <DocsCode>"2026-10"</DocsCode>.
                    Pass it to control the calendar.
                  </>
                ),
              },
              {
                name: "defaultMonth",
                type: "string",
                description:
                  "The first month it shows, when uncontrolled. Defaults to the selected date's month, else today's.",
              },
              {
                name: "onMonthChange",
                type: "((month: ISOMonth, details: ChangeDetails<DatePickerMonthChangeReason>) => void)",
                description:
                  "Runs when the months the calendar shows want to change, as in Calendar, or a typed date or a preset turns them.",
              },
              {
                name: "monthFormat",
                type: '"long" | "narrow" | "short"',
                description:
                  "How month names are written, in the heading and the month select.",
              },
              {
                name: "fixedWeeks",
                type: "boolean",
                description:
                  "Whether every month shows six weeks, so the calendar doesn't change height.",
              },
              {
                name: "showOutsideDays",
                type: "boolean",
                description:
                  "Whether the days of the months before and after show at the edges.",
              },
              {
                name: "today",
                type: "string",
                description: (
                  <>
                    Today's date, for <DocsCode>aria-current</DocsCode> and the
                    starting month. Defaults to today in{" "}
                    <DocsCode>timeZone</DocsCode>, read on the client.
                  </>
                ),
              },
              {
                name: "timeZone",
                type: "string",
                description: (
                  <>
                    The time zone that says what day today is, like{" "}
                    <DocsCode>"America/New_York"</DocsCode>. Defaults to the
                    browser's.
                  </>
                ),
              },
              {
                name: "allowUnavailable",
                type: "boolean",
                description:
                  "Whether a range may hold unavailable dates, like a stay over a booked night.",
              },
              {
                name: "defaultOpen",
                type: "boolean",
                description:
                  "Whether the popup starts open, when uncontrolled.",
              },
              {
                name: "onOpenChangeComplete",
                type: "((open: boolean) => void)",
                description:
                  "Runs once the popup has finished opening or closing, after any animation.",
              },
              {
                name: "presentation",
                type: 'PresentationSetting<"popover">',
                description: (
                  <>
                    How the popup presents. <DocsCode>"sheet"</DocsCode> slides
                    it up from the bottom of the screen, and{" "}
                    <DocsCode>"auto"</DocsCode> does that on small touch
                    screens.
                  </>
                ),
              },
              {
                name: "dismissible",
                type: "boolean",
                description: (
                  <>
                    Whether Escape, an outside press, focus or the window
                    leaving, Android's back gesture and a sheet's swipe can
                    close it. Triggers, Close parts and the controller always
                    can. Pass <DocsCode>false</DocsCode> while it holds unsaved
                    work, and ask in <DocsCode>onDismissAttempt</DocsCode>.
                  </>
                ),
              },
              {
                name: "onDismissAttempt",
                type: "function",
                description: (
                  <>
                    Runs when <DocsCode>dismissible</DocsCode> refused a
                    dismissal made on purpose: Escape, an outside press, back or
                    a swipe. Focus or the window leaving is refused without it.
                    Ask "Discard changes?" here.
                  </>
                ),
              },
              {
                name: "container",
                type: "DocumentFragment | Element | null",
                description:
                  "Renders the popup into this element instead of in place, like a container inside a shadow root or an iframe. On web components, a CSS selector. Nested popups render into it too, unless they set their own.",
              },
              {
                name: "form",
                type: "string",
                description:
                  "The id of the form it belongs to, when it isn't inside it.",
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
                name: 'data-slot="date-picker"',
                description: "Target the date picker in CSS.",
              },
              { name: "data-open", description: "Present while open." },
              {
                name: "data-invalid",
                description:
                  "Present while an input holds text that isn’t a date, or the date it holds is outside min, max or unavailable. It keeps the form from submitting.",
              },
              {
                name: "data-disabled",
                description: "Present when disabled.",
              },
              {
                name: "data-readonly",
                description: "Present when read-only.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="DatePickerInput" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "end",
                type: "boolean",
                default: "false",
                description: "Makes it a range’s end.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="DatePickerTrigger" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "children",
                type: "ReactNode",
                description: "Defaults to a calendar icon.",
              },
              { name: "aria-label", type: "string", default: '"Choose date"' },
            ]}
          />
        </DocsSection>
        <DocsSection title="DatePickerClear" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "children",
                type: "ReactNode",
                description:
                  "Defaults to an X icon named Clear. It hides while there’s nothing to clear.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="DatePickerContent" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "children",
                type: "ReactNode",
                description: "Defaults to a DatePickerCalendar.",
              },
              { name: "align", type: "Align", default: '"start"' },
              { name: "sideOffset", type: "number", default: "6" },
              { name: "collisionPadding", type: "number", default: "8" },
              {
                name: "side",
                type: "Side",
                description:
                  "Which side of the anchor the popup opens on. Flips to the other side when there isn't room. Which side of the input the popup opens on.",
              },
              {
                name: "alignOffset",
                type: "number",
                description: "Shift along the input, in pixels.",
              },
              {
                name: "arrowPadding",
                type: "number",
                description:
                  "Space to keep between the arrow and the popup's corners, in pixels.",
              },
              {
                name: "anchor",
                type: "string | Anchor | null",
                description: (
                  <>
                    Positions the popup against this instead of its trigger: an
                    element, a CSS selector, a point like{" "}
                    <DocsCode>{"{ x, y }"}</DocsCode>, or anything with{" "}
                    <DocsCode>getBoundingClientRect()</DocsCode>. It's read on
                    every check, so it can move. A controller's{" "}
                    <DocsCode>{"open({ anchor })"}</DocsCode> wins for that
                    open.
                  </>
                ),
              },
              {
                name: "container",
                type: "DocumentFragment | Element | null",
                description:
                  "Renders the popup into this element instead of in place, like a container inside a shadow root or an iframe. On web components, a CSS selector. Nested popups render into it too, unless they set their own.",
              },
              {
                name: "finalFocus",
                type: "PopupFocusTarget",
                description:
                  "Where focus goes when the popup closes while focus is inside it.",
              },
              {
                name: "keepMounted",
                type: "boolean",
                description:
                  "Whether the popup stays in the page, hidden, while closed. Its content keeps its state between opens.",
              },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="date-picker-content"',
                description: "Target the popup in CSS.",
              },
              {
                name: "data-side",
                description:
                  "Where the popup ended up after flipping: top, right, bottom or left.",
              },
              {
                name: "data-align",
                description:
                  "How it lines up with the input: start, center or end.",
              },
              {
                name: "--cell-size",
                description: "The size of each day, larger on touch screens.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="DatePickerCalendar" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "months",
                type: "number",
                default: "1",
                description: "How many grids to render, side by side.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="DatePickerPreset" level={3}>
          <DocsPropsTable
            props={[
              { name: "value", type: "string | [string, string]" },
              { name: "render", type: renderType },
            ]}
          />
        </DocsSection>
        <DocsSection title="CalendarDay" level={3}>
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="calendar-day"',
                description: "Target a day in CSS.",
              },
              { name: "data-today", description: "Present on today." },
              {
                name: "data-range-start",
                description: "Present where a range starts.",
              },
              {
                name: "data-range-end",
                description: "Present where a range ends.",
              },
              {
                name: "data-unavailable",
                description: "Present on a day that can’t be picked.",
              },
              {
                name: "data-outside",
                description: "Present on a day of the next or previous month.",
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
            label="DatePicker"
            attributes={[
              {
                name: "value: DatePickerValue",
                description: "The selected value.",
              },
              { name: "mode: DatePickerMode", description: "How it selects." },
              {
                name: "open: boolean",
                description: "Whether the popup is open.",
              },
              {
                name: "disabled: boolean",
                description: "Whether it can't be used.",
              },
              {
                name: "readOnly: boolean",
                description: "Whether dates can be seen but not changed.",
              },
              {
                name: "invalid: boolean",
                description:
                  "Whether an input holds text that isn't a date that can be picked.",
              },
            ]}
          />
          <DocsAttributesTable
            label="DatePickerInput"
            attributes={[
              {
                name: "invalid: boolean",
                description:
                  "Whether its text isn't a date that can be picked, after Enter or blur, or the date it holds can't be picked.",
              },
              {
                name: "disabled: boolean",
                description: "Whether it can't be used.",
              },
              {
                name: "readOnly: boolean",
                description: "Whether its text can't be changed.",
              },
            ]}
          />
          <DocsAttributesTable
            label="DatePickerTrigger"
            attributes={[
              {
                name: "open: boolean",
                description: "Whether the popup is open.",
              },
              {
                name: "disabled: boolean",
                description: "Whether it can't be pressed.",
              },
            ]}
          />
          <DocsAttributesTable
            label="DatePickerContent"
            attributes={[
              {
                name: "open: boolean",
                description:
                  "Whether the popup is open. False while it animates out.",
              },
              {
                name: 'presentation: "popover" | "sheet"',
                description: "How it presents this time it's open.",
              },
            ]}
          />
          <DocsAttributesTable
            label="DatePickerHint"
            attributes={[
              {
                name: "placeholder: string",
                description:
                  'The format, with a letter for each digit, like "MM/DD/YYYY", "TT.MM.JJJJ" in German.',
              },
              {
                name: "example: string",
                description:
                  'December 31 of this year in the format, like "12/31/2026".',
              },
            ]}
          />
          <DocsAttributesTable
            label="DatePickerPreset"
            attributes={[
              {
                name: "selected: boolean",
                description: "Whether its value is the one selected.",
              },
              {
                name: "disabled: boolean",
                description: "Whether it can't be pressed.",
              },
            ]}
          />
          <DocsAttributesTable
            label="DatePickerClear"
            attributes={[
              {
                name: "empty: boolean",
                description: "Whether there's nothing to clear.",
              },
              {
                name: "disabled: boolean",
                description: "Whether it can't be pressed.",
              },
            ]}
          />
        </DocsSection>
      </DocsSection>
    </DocsComponentPage>
  )
}

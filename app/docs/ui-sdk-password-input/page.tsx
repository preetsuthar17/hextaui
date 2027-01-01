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
import { UiSdkPasswordInputControlled } from "@/components/examples/ui-sdk-password-input/controlled"
import { UiSdkPasswordInputController } from "@/components/examples/ui-sdk-password-input/controller"
import { UiSdkPasswordInputDemo } from "@/components/examples/ui-sdk-password-input/demo"
import { UiSdkPasswordInputDisabled } from "@/components/examples/ui-sdk-password-input/disabled"
import { UiSdkPasswordInputInvalid } from "@/components/examples/ui-sdk-password-input/invalid"
import { UiSdkPasswordInputNewPassword } from "@/components/examples/ui-sdk-password-input/new-password"
import { UiSdkPasswordInputReadOnly } from "@/components/examples/ui-sdk-password-input/read-only"
import { UiSdkPasswordInputRtl } from "@/components/examples/ui-sdk-password-input/rtl"
import { UiSdkPasswordInputSignIn } from "@/components/examples/ui-sdk-password-input/sign-in"
import { UiSdkPasswordInputVisible } from "@/components/examples/ui-sdk-password-input/visible"
import { getDocsComponentMetadata } from "@/lib/docs-metadata"

export const metadata = getDocsComponentMetadata("ui-sdk-password-input")

const layerCode = `@layer ui-sdk;

@import "tailwindcss";`

const importCode = `import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputGroup,
  PasswordInputToggle,
} from "@/components/ui/ui-sdk-password-input"`

const usageCode = `<PasswordInput name="password">
  <PasswordInputGroup>
    <PasswordInputControl aria-label="Password" />
    <PasswordInputToggle />
  </PasswordInputGroup>
</PasswordInput>`

const compositionCode = `PasswordInput
├── PasswordInputGroup
│   ├── PasswordInputControl
│   └── PasswordInputToggle
├── PasswordInputCapsLock
└── PasswordInputStrength`

const renderType = "ReactElement | (props, state) => ReactElement"

export default function Page() {
  return (
    <DocsComponentPage slug="ui-sdk-password-input">
      <DocsExample file="ui-sdk-password-input/demo">
        <UiSdkPasswordInputDemo />
      </DocsExample>

      <DocsInstall
        dependencies={[
          "@ui-sdk/react@0.1.0-beta.26",
          "@ui-sdk/core@0.1.0-beta.26",
          "@tabler/icons-react",
          "cn",
        ]}
        files={["components/ui/ui-sdk-password-input.tsx"]}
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
          The control stays a native password field, so password managers,
          autofill and form submission work as they do everywhere else. Put form
          options like <DocsCode>name</DocsCode>, <DocsCode>required</DocsCode>{" "}
          and <DocsCode>autoComplete</DocsCode> on{" "}
          <DocsCode>PasswordInput</DocsCode>, and input attributes like{" "}
          <DocsCode>id</DocsCode> and <DocsCode>placeholder</DocsCode> on{" "}
          <DocsCode>PasswordInputControl</DocsCode>.
        </DocsParagraph>
        <DocsParagraph>
          <DocsCode>autoComplete</DocsCode> defaults to{" "}
          <DocsCode>current-password</DocsCode> for signing in. Use{" "}
          <DocsCode>new-password</DocsCode> to sign up or change a password, so
          the browser offers a strong one, and <DocsCode>off</DocsCode> for
          secrets that aren’t account passwords.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="Composition">
        <DocsCodeBlock code={compositionCode} lang="text" />
      </DocsSection>

      <DocsSection title="Examples">
        <DocsExample
          file="ui-sdk-password-input/new-password"
          title="New password"
          description={
            <>
              <DocsCode>PasswordInputStrength</DocsCode> scores the password
              from 0 to 4 as it’s typed. The checklist reads the same value with{" "}
              <DocsCode>usePasswordInputValue()</DocsCode>. The rules belong to
              the example, since the component sets no password policy.
            </>
          }
        >
          <UiSdkPasswordInputNewPassword />
        </DocsExample>
        <DocsExample
          file="ui-sdk-password-input/sign-in"
          title="Sign in"
          description={
            <>
              Pair it with an email field set to{" "}
              <DocsCode>{'autoComplete="username"'}</DocsCode>. Enter in the
              password submits the form, and submitting hides a shown password
              again so the browser offers to save it.
            </>
          }
        >
          <UiSdkPasswordInputSignIn />
        </DocsExample>
        <DocsExample
          file="ui-sdk-password-input/visible"
          title="Shown at first"
          description={
            <>
              <DocsCode>defaultVisible</DocsCode> starts with the text showing,
              for a secret people need to read, like a Wi-Fi password.
            </>
          }
        >
          <UiSdkPasswordInputVisible />
        </DocsExample>
        <DocsExample
          file="ui-sdk-password-input/controller"
          title="Suggest a password"
          description={
            <>
              A controller from{" "}
              <DocsCode>createPasswordInputController()</DocsCode> sets, shows,
              hides, clears and focuses the field from any button. Writes go
              through <DocsCode>onValueChange</DocsCode> like typing.
            </>
          }
        >
          <UiSdkPasswordInputController />
        </DocsExample>
        <DocsExample
          file="ui-sdk-password-input/controlled"
          title="Controlled visibility"
          description={
            <>
              Pass <DocsCode>visible</DocsCode> and{" "}
              <DocsCode>onVisibleChange</DocsCode>. The reason tells a toggle
              press from a form submit, a reset or the page being hidden.
            </>
          }
        >
          <UiSdkPasswordInputControlled />
        </DocsExample>
        <DocsExample
          file="ui-sdk-password-input/invalid"
          title="Invalid"
          description={
            <>
              <DocsCode>invalid</DocsCode> marks the field and sets{" "}
              <DocsCode>aria-invalid</DocsCode> on the input. Point its{" "}
              <DocsCode>aria-describedby</DocsCode> at your message. A required
              field also turns red after someone leaves it empty.
            </>
          }
        >
          <UiSdkPasswordInputInvalid />
        </DocsExample>
        <DocsExample
          file="ui-sdk-password-input/read-only"
          title="Read-only"
          description="A read-only field can be focused, shown and copied, but not changed, and still submits."
        >
          <UiSdkPasswordInputReadOnly />
        </DocsExample>
        <DocsExample
          file="ui-sdk-password-input/disabled"
          title="Disabled"
          description="A disabled field and its toggle are skipped by Tab, and the value doesn’t submit."
        >
          <UiSdkPasswordInputDisabled />
        </DocsExample>
        <DocsExample
          file="ui-sdk-password-input/rtl"
          title="Right to left"
          description="The toggle sits on the left, and the strength meter fills from the right. Pass labels in your language."
        >
          <UiSdkPasswordInputRtl />
        </DocsExample>
      </DocsSection>

      <DocsSection title="Controller">
        <DocsParagraph>
          Create one with <DocsCode>createPasswordInputController()</DocsCode>{" "}
          and pass it as <DocsCode>controller</DocsCode>.
        </DocsParagraph>
        <DocsParagraph>
          Every write method takes an optional{" "}
          <DocsCode>{"{ reason, event }"}</DocsCode>, and runs the change
          callback like typing or a press. <DocsCode>setVisible()</DocsCode> and{" "}
          <DocsCode>toggleVisible()</DocsCode> return <DocsCode>false</DocsCode>{" "}
          when the change is canceled.
        </DocsParagraph>
        <DocsAttributesTable
          label="Method"
          attributes={[
            { name: "getValue()", description: "The current value." },
            {
              name: "setValue(value, options?)",
              description: (
                <>
                  Sets the value as if the user typed it, so{" "}
                  <DocsCode>input</DocsCode> fires. Returns false when the
                  change was canceled or nothing changed.
                </>
              ),
            },
            {
              name: "clear(options?)",
              description: (
                <>
                  Empties the field, as if the user deleted the text, so{" "}
                  <DocsCode>input</DocsCode> fires. Returns false when the
                  change was canceled or nothing changed.
                </>
              ),
            },
            {
              name: "isVisible()",
              description: "Whether the password is shown.",
            },
            {
              name: "setVisible(visible, options?)",
              description:
                "Shows or hides the password. Returns false when canceled.",
            },
            {
              name: "toggleVisible(options?)",
              description:
                "Shows the password if it's hidden, and hides it if it's shown. Returns false when canceled.",
            },
            { name: "focus()", description: "Moves focus to the field." },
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
              name: "input-change",
              description: (
                <>
                  Typing, pasting or dropping changed a text field's value; in a
                  combobox it can also open or close it, or Enter keeps the
                  typed text as the value. Event: <DocsCode>Event</DocsCode>.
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
              name: "imperative",
              description: (
                <>
                  A controller or <DocsCode>api</DocsCode> call.
                </>
              ),
            },
            {
              name: "toggle-press",
              description: (
                <>
                  A toggle was pressed: a password input's, which shows or hides
                  the password, or a carousel's, which starts or stops rotation.
                  Event: <DocsCode>MouseEvent | KeyboardEvent</DocsCode>.
                </>
              ),
            },
            {
              name: "form-submit",
              description: (
                <>
                  The form was submitted, which hides a shown password so the
                  browser offers to save it. Event:{" "}
                  <DocsCode>SubmitEvent</DocsCode>.
                </>
              ),
            },
            { name: "reset", description: "A form reset." },
            {
              name: "page-hide",
              description: (
                <>
                  The page was hidden, like when navigating away, which hides a
                  shown password before the browser keeps the page. Event:{" "}
                  <DocsCode>PageTransitionEvent</DocsCode>.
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
          ]}
        />
        <DocsAttributesTable
          label="Callback"
          attributes={[
            {
              name: "onValueChange",
              description: (
                <>
                  On <DocsCode>PasswordInput</DocsCode>, it gets{" "}
                  <DocsCode>(value, details)</DocsCode>: the new password and
                  the reason.
                </>
              ),
            },
            {
              name: "onVisibleChange",
              description: (
                <>
                  On <DocsCode>PasswordInput</DocsCode>, it gets{" "}
                  <DocsCode>(visible, details)</DocsCode>: whether the password
                  wants to show, and the reason.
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
              description: (
                <>
                  Empties the field, as if the user deleted the text, so{" "}
                  <DocsCode>input</DocsCode> fires. Returns false when the
                  change was canceled or nothing changed.
                </>
              ),
            },
            {
              name: "setValue",
              description: (
                <>
                  Sets the value as if the user typed it, so{" "}
                  <DocsCode>input</DocsCode> fires. Returns false when the
                  change was canceled or nothing changed.
                </>
              ),
            },
            {
              name: "setVisible",
              description:
                "Shows or hides the password. Returns false when canceled.",
            },
            {
              name: "toggleVisible",
              description:
                "Shows the password if it's hidden, and hides it if it's shown. Returns false when canceled.",
            },
          ]}
        />
      </DocsSection>
      <DocsSection title="Server rendering">
        <DocsParagraph>
          The field and its toggle render on the server. The password never goes
          into a <DocsCode>data-</DocsCode> attribute, but a controlled{" "}
          <DocsCode>value</DocsCode> ends up in the input’s{" "}
          <DocsCode>value</DocsCode> attribute, which React does for every
          controlled input. The examples stay uncontrolled for that reason.
        </DocsParagraph>
      </DocsSection>
      <DocsSection title="Keyboard">
        <DocsKeyboardTable
          keys={[
            {
              keys: ["Tab"],
              description: "Moves from the field to the toggle.",
            },
            {
              keys: ["Space", "Enter"],
              description:
                "Shows or hides the password from the toggle, and keeps focus on it.",
            },
            {
              keys: ["Enter"],
              description:
                "Submits the form from the field. It never presses the toggle.",
            },
          ]}
        />
      </DocsSection>

      <DocsSection title="Accessibility">
        <DocsParagraph>
          The toggle is a toggle button with a fixed name, “Show password”, and{" "}
          <DocsCode>aria-pressed</DocsCode> tells screen readers whether the
          password is shown. Rename it for other secrets and languages. A
          pointer press on the toggle keeps the caret where it was in the field.
        </DocsParagraph>
        <DocsParagraph>
          <DocsCode>PasswordInputCapsLock</DocsCode> opens below the field while
          Caps Lock is on and the field has focus, and says so through a status
          region. <DocsCode>PasswordInputStrength</DocsCode> is a meter whose
          value text is the strength label, read on demand rather than announced
          on every key. Shown passwords skip spellcheck, autocorrect and
          capitalization.
        </DocsParagraph>
        <DocsParagraph>
          No part writes the password into a <DocsCode>data-*</DocsCode>{" "}
          attribute. The root and control only carry booleans like{" "}
          <DocsCode>data-filled</DocsCode>, and the meter carries the score. A
          controlled <DocsCode>value</DocsCode> does make React keep a{" "}
          <DocsCode>value</DocsCode> attribute in the DOM, so read the password
          with <DocsCode>onValueChange</DocsCode> or{" "}
          <DocsCode>usePasswordInputValue()</DocsCode> instead.
        </DocsParagraph>
      </DocsSection>

      <DocsSection title="API reference">
        <DocsParagraph>
          Each part wraps the UI SDK part of the same name and accepts all of
          its props, including <DocsCode>render</DocsCode> and a{" "}
          <DocsCode>className</DocsCode> that can be a function of the part’s
          state.
        </DocsParagraph>
        <DocsSection title="PasswordInput" level={3}>
          <DocsPropsTable
            props={[
              { name: "value", type: "string" },
              { name: "defaultValue", type: "string" },
              {
                name: "onValueChange",
                type: "(value: string, details) => void",
              },
              { name: "visible", type: "boolean" },
              { name: "defaultVisible", type: "boolean", default: "false" },
              {
                name: "onVisibleChange",
                type: "(visible: boolean, details) => void",
                description:
                  "details.reason is toggle-press, form-submit, reset, page-hide or imperative.",
              },
              {
                name: "autoComplete",
                type: '"current-password" | "new-password" | "off" | string',
                default: '"current-password"',
              },
              { name: "invalid", type: "boolean", default: "false" },
              { name: "disabled", type: "boolean", default: "false" },
              { name: "readOnly", type: "boolean", default: "false" },
              { name: "required", type: "boolean", default: "false" },
              { name: "name", type: "string" },
              { name: "form", type: "string" },
              {
                name: "controller",
                type: "PasswordInputController",
                description: "From createPasswordInputController().",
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
                name: 'data-slot="password-input"',
                description: "Target the password input in CSS.",
              },
              {
                name: "data-visible",
                description: "Present while the password is shown.",
              },
              {
                name: "data-capslock",
                description:
                  "Present while Caps Lock is on and the field has focus.",
              },
              {
                name: "data-filled",
                description: "Present while the field holds any text.",
              },
              {
                name: "data-invalid",
                description: "Present when invalid.",
              },
              {
                name: "data-disabled",
                description: "Present when disabled.",
              },
              {
                name: "data-readonly",
                description: "Present when read-only.",
              },
              {
                name: "data-required",
                description: "Present when a password is required.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="PasswordInputGroup" level={3}>
          <DocsParagraph>
            The box around the field and the toggle. It draws the focus ring
            when the field has focus.
          </DocsParagraph>
        </DocsSection>
        <DocsSection title="PasswordInputControl" level={3}>
          <DocsPropsTable
            props={[
              { name: "id", type: "string" },
              { name: "placeholder", type: "string" },
              { name: "render", type: renderType },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="password-input-control"',
                description: "Target the native input in CSS.",
              },
              {
                name: "data-visible",
                description: "Present while it’s a text field.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="PasswordInputToggle" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "aria-label",
                type: "string",
                default: '"Show password"',
              },
              {
                name: "children",
                type: "ReactNode | (state) => ReactNode",
                description:
                  "Defaults to an eye that crossfades to a closed eye.",
              },
              { name: "render", type: renderType },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="password-input-toggle"',
                description: "Target the toggle in CSS.",
              },
              {
                name: "aria-pressed",
                description: "true while the password is shown.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="PasswordInputCapsLock" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "children",
                type: "ReactNode",
                default: '"Caps Lock is on"',
              },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="password-input-capslock"',
                description: "Target the hint in CSS.",
              },
              {
                name: "data-active",
                description: "Present while Caps Lock is on.",
              },
            ]}
          />
        </DocsSection>
        <DocsSection title="PasswordInputStrength" level={3}>
          <DocsPropsTable
            props={[
              {
                name: "getStrength",
                type: "(password: string) => 0 | 1 | 2 | 3 | 4",
                default: "scorePassword",
                description:
                  "Scores the password. The default weighs length, character variety, repeats and common passwords. Use a stronger estimator like zxcvbn for real policies.",
              },
              {
                name: "labels",
                type: "[string, string, string, string, string]",
                default: '["", "Weak", "Fair", "Good", "Strong"]',
              },
              {
                name: "label",
                type: "string",
                default: '"Password strength"',
              },
            ]}
          />
          <DocsAttributesTable
            attributes={[
              {
                name: 'data-slot="password-input-strength"',
                description: "Target the meter in CSS.",
              },
              {
                name: "data-score",
                description: "The score, from 0 for empty to 4.",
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
            label="PasswordInput"
            attributes={[
              {
                name: "visible: boolean",
                description: "Whether the password is shown.",
              },
              {
                name: "capsLock: boolean",
                description:
                  "Whether Caps Lock is on while the field has focus.",
              },
              {
                name: "filled: boolean",
                description: "Whether the field holds any text.",
              },
              {
                name: "disabled: boolean",
                description: (
                  <>
                    Whether the field is disabled, by itself, its Field or a{" "}
                    <DocsCode>{"<fieldset>"}</DocsCode>.
                  </>
                ),
              },
              {
                name: "readOnly: boolean",
                description: "Whether the field is read-only.",
              },
              {
                name: "required: boolean",
                description:
                  "Whether a form won't submit while the field is empty.",
              },
            ]}
          />
        </DocsSection>
      </DocsSection>
    </DocsComponentPage>
  )
}

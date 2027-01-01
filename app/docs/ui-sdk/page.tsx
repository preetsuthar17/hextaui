import type { Metadata } from "next"

import { JsonLd } from "@/components/site/json-ld"
import Link from "@/components/site/link"

import { DocsCodeBlock } from "@/components/docs/docs-code-block"
import {
  DocsCode,
  DocsHeading,
  DocsList,
  DocsParagraph,
} from "@/components/docs/docs-content"
import { DocsPage } from "@/components/docs/docs-page"
import { DocsAttributesTable } from "@/components/docs/docs-props-table"
import { docsUiSdk, type DocsTocItem } from "@/lib/docs"
import { getRegistryItemUrl } from "@/lib/docs-registry"
import { metadataTitle, pageMetadata } from "@/lib/metadata"
import { pageJsonLd } from "@/lib/structured-data"

const version = "0.1.0-beta.26"

const description =
  "Set up HextaUI's styled UI SDK components: install, the cascade layer, pinning, state and change details, forms, server rendering, testing and known issues."

export const metadata: Metadata = pageMetadata({
  title: "UI SDK components: getting started",
  description,
  path: "/docs/ui-sdk",
  markdown: "/docs/ui-sdk.md",
})

const toc: DocsTocItem[] = [
  { id: "components", title: "Components" },
  { id: "install", title: "Install" },
  { id: "cascade-layer", title: "Cascade layer" },
  { id: "versions", title: "Versions" },
  { id: "styling", title: "Styling" },
  { id: "state-and-changes", title: "State and changes" },
  { id: "forms", title: "Forms" },
  { id: "server-rendering", title: "Server rendering" },
  { id: "right-to-left", title: "Right to left" },
  { id: "agents", title: "Agents" },
  { id: "with-base-ui", title: "With the Base UI components" },
  { id: "testing", title: "Testing" },
  { id: "debugging", title: "Debugging" },
  { id: "known-issues", title: "Known issues" },
]

const installCode = `pnpm dlx shadcn@latest add ${getRegistryItemUrl("ui-sdk-rating")}`

const dependenciesCode = `pnpm add @ui-sdk/react@${version} @ui-sdk/core@${version}`

const layerCode = `@layer ui-sdk;

@import "tailwindcss";`

const usageCode = `import { Rating, RatingItem } from "@/components/ui/ui-sdk-rating"

export function Feedback() {
  return (
    <Rating aria-label="How was it?" name="score" defaultValue={4}>
      <RatingItem />
    </Rating>
  )
}`

const stateClassCode = `<RatingItem
  className={(state) => (state.checked ? "scale-110" : undefined)}
/>`

const renderCode = `<TreeItemLabel render={<a href="/docs/intro" />}>Intro</TreeItemLabel>`

const changeCode = `<Rating
  aria-label="Score"
  onValueChange={(value, details) => {
    if (details.source === "agent" && value === 1) {
      details.cancel()
    }
  }}
>
  <RatingItem />
</Rating>`

const controllerCode = `const [rating] = React.useState(createRatingController)

<Rating aria-label="Score" controller={rating}>
  <RatingItem />
</Rating>
<Button onClick={() => rating.setValue(5)}>Rate 5</Button>`

const testingCode = `beforeAll(() => {
  Element.prototype.getAnimations ??= () => []
})`

const strictCode = `globalThis.__UI_SDK_STRICT__ = true`

export default function Page() {
  return (
    <DocsPage
      href="/docs/ui-sdk"
      title="UI SDK"
      description={description}
      markdownHref="/docs/ui-sdk.md"
      toc={toc}
    >
      <JsonLd
        data={pageJsonLd({
          path: "/docs/ui-sdk",
          name: metadataTitle(metadata),
          description: String(metadata.description),
          breadcrumbs: [
            { name: "Docs", path: "/docs" },
            { name: "UI SDK", path: "/docs/ui-sdk" },
          ],
        })}
      />
      <DocsParagraph>
        HextaUI’s main components are built on Base UI. The UI SDK set covers
        what Base UI doesn’t have, like a color picker, a tree and an image
        cropper, and it’s built on Vercel’s UI SDK instead. Each one is styled
        with the same tokens as the rest of HextaUI and installs into your
        project like any other component, so you own the code.
      </DocsParagraph>
      <DocsParagraph>
        UI SDK (<DocsCode>@ui-sdk/react</DocsCode>, Apache-2.0) is headless: it
        handles focus, keyboard, ARIA, forms and server rendering, and it lets
        AI agents read and operate the components. It’s in beta. These
        components use {version}, pinned exactly, and some of its components are
        still marked experimental.
      </DocsParagraph>

      <DocsHeading id="components">Components</DocsHeading>
      <DocsList>
        {docsUiSdk.map((component) => (
          <li key={component.slug}>
            <Link href={`/docs/${component.slug}`}>{component.name}</Link>
          </li>
        ))}
      </DocsList>

      <DocsHeading id="install">Install</DocsHeading>
      <DocsParagraph>
        Add a component with the shadcn CLI. It installs the two UI SDK packages
        at the pinned version along with the component’s file.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={installCode} lang="bash" />
      <DocsParagraph>
        To add the packages by hand, pin both to the same version. The React
        package lists <DocsCode>@ui-sdk/core</DocsCode> as a peer dependency.
        Both need React 19.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={dependenciesCode} lang="bash" />
      <DocsParagraph>Then render it like any other component.</DocsParagraph>
      <DocsCodeBlock className="mt-4" code={usageCode} />

      <DocsHeading id="cascade-layer">Cascade layer</DocsHeading>
      <DocsParagraph>
        UI SDK adds a little CSS of its own, in a cascade layer named{" "}
        <DocsCode>ui-sdk</DocsCode>, once a component mounts. Declare that layer
        at the top of your global stylesheet, above the Tailwind import, so your
        classes win over it. Without it, the <DocsCode>ui-sdk</DocsCode> layer
        is created when the first component mounts, after Tailwind’s layers, so
        its rules beat your Tailwind utilities.
      </DocsParagraph>
      <DocsCodeBlock
        className="mt-4"
        code={layerCode}
        lang="css"
        title="app/globals.css"
      />

      <DocsHeading id="versions">Versions</DocsHeading>
      <DocsParagraph>
        UI SDK is a beta, and its APIs still change between versions. HextaUI
        pins an exact version, tests every component against it, and moves all
        of them together. The changelog says when. Keep both packages on the
        version this page names, and don’t let a caret range pick a newer beta
        for you.
      </DocsParagraph>
      <DocsParagraph>
        If your package manager holds back new releases for a few days, like
        pnpm’s <DocsCode>minimumReleaseAge</DocsCode>, a version published in
        the last few days needs an exception for both packages.
      </DocsParagraph>

      <DocsHeading id="styling">Styling</DocsHeading>
      <DocsParagraph>
        Every part sets <DocsCode>data-slot</DocsCode> to its name, like{" "}
        <DocsCode>rating-item</DocsCode>, and state attributes such as{" "}
        <DocsCode>data-checked</DocsCode>, <DocsCode>data-disabled</DocsCode> or{" "}
        <DocsCode>data-open</DocsCode>. Values that change often, like a star’s
        fill or a tree row’s depth, arrive as CSS variables, such as{" "}
        <DocsCode>--rating-fill</DocsCode>. Each component page lists them under
        API reference.
      </DocsParagraph>
      <DocsParagraph>
        A part’s <DocsCode>className</DocsCode>, <DocsCode>style</DocsCode> and{" "}
        <DocsCode>children</DocsCode> can also be functions of its state, which
        each page lists under State.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={stateClassCode} />
      <DocsParagraph>
        Pass <DocsCode>render</DocsCode> to render a part as another element,
        like a link. The part keeps its role, tab stop, ARIA references, state
        attributes and <DocsCode>data-slot</DocsCode>.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={renderCode} />
      <DocsParagraph>
        Popups enter with <DocsCode>data-starting-style</DocsCode> on their
        first frame and leave with <DocsCode>data-ending-style</DocsCode>, and
        they stay mounted until their transition ends. Animate with CSS
        transitions on those attributes.
      </DocsParagraph>

      <DocsHeading id="state-and-changes">State and changes</DocsHeading>
      <DocsParagraph>
        Every component works uncontrolled, with{" "}
        <DocsCode>defaultValue</DocsCode>, or controlled, with{" "}
        <DocsCode>value</DocsCode> and <DocsCode>onValueChange</DocsCode>. Other
        state follows the same pattern, like <DocsCode>open</DocsCode>,{" "}
        <DocsCode>expanded</DocsCode> or <DocsCode>crop</DocsCode>. A controlled
        value that never updates keeps the component where it was.
      </DocsParagraph>
      <DocsParagraph>
        Change callbacks get the new value first, then{" "}
        <DocsCode>details</DocsCode>:
      </DocsParagraph>
      <DocsAttributesTable
        label="Field"
        attributes={[
          {
            name: "reason",
            description:
              "Why it changed, like item-press, list-navigation, reset or imperative. Each page lists its reasons under Change details.",
          },
          {
            name: "event",
            description:
              "The DOM event behind it, typed by the reason. Undefined for controllers.",
          },
          {
            name: "source",
            description:
              "How it was caused: mouse, touch, pen, keyboard, virtual, programmatic or agent. Use it for analytics and focus choices, never to change behavior.",
          },
          {
            name: "cancel()",
            description:
              "Stops the change. A controlled component ignores it, since its next value comes from you.",
          },
          {
            name: "canceled",
            description: "Whether cancel() was called.",
          },
        ]}
      />
      <DocsCodeBlock className="mt-4" code={changeCode} />
      <DocsParagraph>
        A controller changes a component from anywhere, like a button elsewhere
        on the page. Create it once per component, pass it as{" "}
        <DocsCode>controller</DocsCode>, and call its methods. They go through
        the same change callbacks as a person’s input, report{" "}
        <DocsCode>imperative</DocsCode> as the reason, and return{" "}
        <DocsCode>false</DocsCode> when the change is canceled. Reads return{" "}
        <DocsCode>undefined</DocsCode> before the component mounts.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={controllerCode} />

      <DocsHeading id="forms">Forms</DocsHeading>
      <DocsParagraph>
        Components that hold a value render hidden native inputs, so they work
        in a plain <DocsCode>{"<form>"}</DocsCode> and in React form actions.
        Give one a <DocsCode>name</DocsCode> to submit its value, and use{" "}
        <DocsCode>required</DocsCode>, <DocsCode>disabled</DocsCode>,{" "}
        <DocsCode>readOnly</DocsCode> and <DocsCode>form</DocsCode> as you would
        on an input. A form reset returns each one to its default and reports
        the reason <DocsCode>reset</DocsCode>. When the browser brings a page
        back from its cache, restored values report <DocsCode>restore</DocsCode>
        .
      </DocsParagraph>

      <DocsHeading id="server-rendering">Server rendering</DocsHeading>
      <DocsParagraph>
        Every UI SDK module already carries{" "}
        <DocsCode>{'"use client"'}</DocsCode>, so a Server Component can render
        these components directly. Roles, ARIA attributes, tab stops and CSS
        variables render on the server, so the page is usable and laid out
        before it hydrates. Text typed before the page hydrates is kept. Each
        component page has a Server rendering section with what its HTML holds.
      </DocsParagraph>
      <DocsParagraph>
        Parts generate their own ids. Pass an explicit <DocsCode>id</DocsCode>{" "}
        only when something outside the component needs it, and keep the
        component inside one Suspense boundary.
      </DocsParagraph>

      <DocsHeading id="right-to-left">Right to left</DocsHeading>
      <DocsParagraph>
        Components read the direction from the page: set{" "}
        <DocsCode>{'dir="rtl"'}</DocsCode> on <DocsCode>{"<html>"}</DocsCode> or
        any element around them. Horizontal arrow keys swap, and icons like
        chevrons mirror. There’s no direction provider in React.
      </DocsParagraph>

      <DocsHeading id="agents">Agents</DocsHeading>
      <DocsParagraph>
        UI SDK can connect an AI agent to these components. It reads their state
        and calls their actions through the same change callbacks a person
        triggers, and your app decides what it may change. The{" "}
        <Link href="/docs/ui-sdk-agents">agent bridge guide</Link> shows how.
        Only UI SDK components take part. HextaUI’s Base UI components, like its
        Button and Select, are invisible to the agent.
      </DocsParagraph>

      <DocsHeading id="with-base-ui">With the Base UI components</DocsHeading>
      <DocsParagraph>
        Both sets share the same tokens, sizes and focus rings, so they sit side
        by side in one form. Two things differ:
      </DocsParagraph>
      <DocsList>
        <li>
          UI SDK controls only read invalid state from UI SDK’s own Field, not
          Base UI’s. The File Input, Password Input, Number Input, Date Input
          and Time Input take an <DocsCode>invalid</DocsCode> prop instead,
          which sets <DocsCode>data-invalid</DocsCode> on the root and{" "}
          <DocsCode>aria-invalid</DocsCode> on the control.
        </li>
        <li>
          A <DocsCode>data-slot</DocsCode> you pass to a UI SDK part is replaced
          by the part’s own name, unlike Base UI, where your value wins. Target
          UI SDK parts by their own slot names.
        </li>
      </DocsList>

      <DocsHeading id="testing">Testing</DocsHeading>
      <DocsParagraph>
        Components that animate in and out, like a tree’s groups, call{" "}
        <DocsCode>getAnimations()</DocsCode>, which jsdom doesn’t have. Stub it
        in your test setup.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={testingCode} />
      <DocsParagraph>
        Popups are <DocsCode>popover</DocsCode> elements, so jsdom treats their
        content as hidden, and Testing Library queries need{" "}
        <DocsCode>{"{ hidden: true }"}</DocsCode>. A form reset can land a tick
        after the reset event, so wrap checks after a reset in{" "}
        <DocsCode>waitFor</DocsCode>.
      </DocsParagraph>

      <DocsHeading id="debugging">Debugging</DocsHeading>
      <DocsParagraph>
        Pass <DocsCode>debug</DocsCode> to a component’s root to log every
        change with its reason to the console, in development builds. To turn UI
        SDK’s development warnings into errors, set a global before your app
        renders.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={strictCode} />

      <DocsHeading id="known-issues">Known issues</DocsHeading>
      <DocsParagraph>
        These are open in {version}. Each component page notes its own
        workarounds.
      </DocsParagraph>
      <DocsList>
        <li>
          Number Input’s field is a text input without the{" "}
          <DocsCode>spinbutton</DocsCode> role, so screen readers don’t hear its
          bounds. Its steppers have no name by default, so HextaUI names them
          Increase and Decrease.
        </li>
        <li>
          A Number Input <DocsCode>format</DocsCode> with a unit{" "}
          <DocsCode>Intl.NumberFormat</DocsCode> doesn’t support, like{" "}
          <DocsCode>pixel</DocsCode>, throws while rendering. Use a sanctioned
          unit.
        </li>
        <li>
          UI SDK writes <DocsCode>data-selected</DocsCode> as an empty
          attribute, and shadcn’s <DocsCode>data-selected:</DocsCode> variant
          only matches <DocsCode>{'"true"'}</DocsCode>. Use{" "}
          <DocsCode>data-[selected]:</DocsCode>, as HextaUI’s Tree does.
        </li>
      </DocsList>
    </DocsPage>
  )
}

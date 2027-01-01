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
import { DocsExample } from "@/components/docs/docs-example"
import { DocsPage } from "@/components/docs/docs-page"
import { DocsAttributesTable } from "@/components/docs/docs-props-table"
import { UiSdkAgentsDemo } from "@/components/examples/ui-sdk-agents/demo"
import type { DocsTocItem } from "@/lib/docs"
import { metadataTitle, pageMetadata } from "@/lib/metadata"
import { pageJsonLd } from "@/lib/structured-data"

const description =
  "Let an AI agent read and operate HextaUI's UI SDK components: snapshot and act, permissions, confirmation, observing changes, undo, a server-side model and WebMCP."

export const metadata: Metadata = pageMetadata({
  title: "UI SDK agent bridge: let AI agents use your UI",
  description,
  path: "/docs/ui-sdk-agents",
  markdown: "/docs/ui-sdk-agents.md",
})

const toc: DocsTocItem[] = [
  { id: "try-it", title: "Try it" },
  { id: "create-the-bridge", title: "Create the bridge" },
  { id: "read-the-page", title: "Read the page" },
  { id: "change-a-value", title: "Change a value" },
  { id: "find-list-items", title: "Find list items" },
  { id: "permissions", title: "Permissions" },
  { id: "choose-the-actions", title: "Choose the actions", depth: 3 },
  { id: "ask-first", title: "Ask first", depth: 3 },
  {
    id: "mark-what-needs-a-person",
    title: "Mark what needs a person",
    depth: 3,
  },
  { id: "hide-parts-of-the-page", title: "Hide parts of the page", depth: 3 },
  { id: "cancel-a-value-change", title: "Cancel a value change", depth: 3 },
  { id: "observe-changes", title: "Observe changes" },
  { id: "history-and-undo", title: "History and undo" },
  { id: "connect-a-model", title: "Connect a model" },
  { id: "webmcp", title: "WebMCP" },
  { id: "hextaui-components", title: "HextaUI components" },
  { id: "reference", title: "Reference" },
]

const bridgeCode = `"use client"

import { createAgent } from "@ui-sdk/react/agent"

export const agent = createAgent()`

const snapshotCode = `const components = agent.snapshot()`

const snapshotResult = `[
  {
    "ref": "c1",
    "component": "rating",
    "actions": ["setValue"],
    "label": "Score",
    "value": "3",
    "max": 5
  },
  {
    "ref": "c2",
    "component": "segmented-control",
    "actions": ["setValue"],
    "label": "View",
    "value": "list",
    "items": [
      { "value": "list", "label": "List" },
      { "value": "grid", "label": "Grid" }
    ]
  },
  {
    "ref": "c3",
    "component": "button",
    "actions": ["press"],
    "label": "Buy credits",
    "confirm": "Charges $20 to your card"
  }
]`

const actCode = `const result = await agent.act({
  steps: [{ ref: "Score", action: "setValue", args: [5] }],
})`

const actResult = `{
  "ok": true,
  "steps": [
    {
      "step": 0,
      "ref": "c1",
      "changes": [
        { "component": "rating", "label": "Score", "key": "value", "value": "5" }
      ]
    }
  ],
  "appeared": [],
  "values": { "c1 Score": "5", "c2 View": "list" }
}`

const queryCode = `const found = await agent.query({ within: "Region", text: "Europe" })
if ("error" in found) {
  throw new Error(found.error)
}
const [region] = found`

const allowCode = `const agent = createAgent({
  allow: ({ component, label, action }) =>
    component === "segmented-control" && label === "View" && action === "setValue",
})`

const askCode = `const agent = createAgent({
  allow: (step, { signal }) =>
    step.confirm ? showConfirm(step.confirm, { signal }) : true,
})`

const confirmCode = `<Button
  data-agent-confirm="Charges $20 to your card for 1,000 credits"
  onClick={buyCredits}
>
  Buy credits
</Button>`

const hiddenCode = `<section data-agent-hidden>
  <RecoveryCodes />
</section>

<div data-agent-secret>
  <PasswordInput name="token" />
</div>`

const cancelCode = `<SegmentedControl
  aria-label="Plan"
  onValueChange={(value, details) => {
    if (details.source === "agent" && value === "enterprise") {
      details.cancel()
    }
  }}
>`

const subscribeCode = `import type { ObservedChange } from "@ui-sdk/react/observe"

const changes: ObservedChange[] = []

const stop = agent.subscribe((change) => {
  if (change.source !== "agent") {
    changes.push(change)
  }
})`

const historyCode = `import { createHistory, stageChanges } from "@ui-sdk/react/history"

const history = createHistory(agent)

await history.undoSource("agent")

const staged = await stageChanges(agent, [{ ref: "View", value: "grid" }])`

const serverCode = `import { convertToModelMessages, jsonSchema, streamText, tool } from "ai"
import { agentTools } from "@ui-sdk/core/agent"

const tools = Object.fromEntries(
  agentTools.map(({ name, description, inputSchema }) => [
    name,
    tool({ description, inputSchema: jsonSchema(inputSchema) }),
  ])
)

export async function POST(request: Request) {
  const { messages } = await request.json()
  const result = streamText({
    model: "anthropic/claude-sonnet-5.6",
    messages: await convertToModelMessages(messages),
    tools,
  })
  return result.toUIMessageStreamResponse()
}`

const clientCode = `const turn = React.useRef(new AbortController())

const { messages, sendMessage, addToolOutput } = useChat({
  sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithToolCalls,
  async onToolCall({ toolCall }) {
    const tool = toolCall.toolName as "snapshot" | "act" | "query"
    const output =
      tool === "act"
        ? await agent.act(toolCall.input as never, {
            signal: turn.current.signal,
          })
        : await agent[tool](toolCall.input as never)
    addToolOutput({ tool, toolCallId: toolCall.toolCallId, output })
  },
})`

const webmcpCode = `import { registerTools } from "@ui-sdk/react/agent"

const unregister = registerTools(agent, {
  allow: (step, { signal }) =>
    step.confirm ? showConfirm(step.confirm, { signal }) : true,
})`

const components = [
  ["Color Picker", "setValue"],
  ["Date Input", "setValue, clear"],
  ["Date Picker", "setValue, clear, setOpen, setMonth, next, previous"],
  ["File Input", "addFiles, removeFile, setValue, clear, open"],
  ["Image Cropper", "setCrop, setZoom, rotate, flip"],
  ["Listbox", "setValue, clear, selectAll"],
  ["Meter", "None. Agents read its value, min and max."],
  ["Number Input", "setValue, increment, decrement"],
  ["Password Input", "setValue, clear, setVisible, toggleVisible"],
  ["Rating", "setValue"],
  ["Segmented Control", "setValue"],
  ["Stepper", "setValue, within reach of the current step"],
  ["Time Input", "setValue, clear"],
  ["Timeline", "None. Agents read it."],
  ["Token Input", "setValue, insert, removeToken, clear"],
  [
    "Tree",
    "setValue, setChecked, setExpanded, expand, collapse, expandAll, collapseAll",
  ],
  [
    "Waterfall",
    "setValue, setExpanded, expand, collapse, expandAll, collapseAll",
  ],
]

export default function Page() {
  return (
    <DocsPage
      href="/docs/ui-sdk-agents"
      title="Agent bridge"
      description={description}
      markdownHref="/docs/ui-sdk-agents.md"
      toc={toc}
    >
      <JsonLd
        data={pageJsonLd({
          path: "/docs/ui-sdk-agents",
          name: metadataTitle(metadata),
          description: String(metadata.description),
          breadcrumbs: [
            { name: "Docs", path: "/docs" },
            { name: "UI SDK", path: "/docs/ui-sdk" },
            { name: "Agent bridge", path: "/docs/ui-sdk-agents" },
          ],
        })}
      />
      <DocsParagraph>
        UI SDK can connect an AI agent to the components on a page. The agent
        reads their state and calls their actions, like setting a rating or
        picking a date. Every action goes through the same change callbacks a
        person triggers, so your app sees it, can refuse it, and can ask the
        person first. This works with every component in HextaUI’s{" "}
        <Link href="/docs/ui-sdk">UI SDK set</Link>.
      </DocsParagraph>
      <DocsParagraph>
        The agent only sees UI SDK components. HextaUI’s Base UI components,
        like its Button and Select, don’t take part, and neither do plain links
        or inputs. Build the parts an agent should use from UI SDK components.
        Everything on this page uses <DocsCode>@ui-sdk/react</DocsCode>{" "}
        0.1.0-beta.26, where the bridge is still beta.
      </DocsParagraph>

      <DocsHeading id="try-it">Try it</DocsHeading>
      <DocsParagraph>
        The buttons below call the bridge the way a model would. The rating, the
        segmented control and Buy credits are UI SDK components. The buttons
        that run the calls are HextaUI’s Base UI buttons, so the agent can’t see
        them. Buy credits carries a confirmation mark, so pressing it waits for
        your answer.
      </DocsParagraph>
      <DocsExample file="ui-sdk-agents/demo">
        <UiSdkAgentsDemo />
      </DocsExample>

      <DocsHeading id="create-the-bridge">Create the bridge</DocsHeading>
      <DocsParagraph>
        Create one bridge for your app, in the browser. It finds the components
        already on the page and registers new ones as they mount, so you can
        create it at startup or when an assistant opens. Import it from the same
        package as your components, so both share one copy of the core.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={bridgeCode} title="lib/agent.ts" />
      <DocsParagraph>
        The bridge has no <DocsCode>destroy</DocsCode> method. Stop
        subscriptions and WebMCP tools with the functions they return.
      </DocsParagraph>

      <DocsHeading id="read-the-page">Read the page</DocsHeading>
      <DocsParagraph>
        <DocsCode>snapshot()</DocsCode> returns every component on the page,
        synchronously, once they’ve mounted. Give each component an accessible
        name, with <DocsCode>aria-label</DocsCode> or a label, since that’s how
        both people using a screen reader and agents tell them apart.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={snapshotCode} />
      <DocsParagraph>
        For a rating, a segmented control and a marked button, it returns:
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={snapshotResult} lang="json" />
      <DocsList>
        <li>
          <DocsCode>ref</DocsCode> identifies the component while it’s on the
          page, across re-renders.
        </li>
        <li>
          <DocsCode>actions</DocsCode> lists what the agent can ask it to do
          right now. A disabled component lists none.
        </li>
        <li>
          Values read as text, so a rating’s score of 3 is{" "}
          <DocsCode>{'"3"'}</DocsCode>.
        </li>
        <li>
          <DocsCode>items</DocsCode> lists a component’s choices. Choices
          rendered on the page, as in a Listbox, are all listed. Choices in a
          closed popup come from the <DocsCode>items</DocsCode> prop and are
          listed when there are ten or fewer. Past that,{" "}
          <DocsCode>more</DocsCode> says how many, and{" "}
          <DocsCode>query()</DocsCode> lists them.
        </li>
        <li>
          A page with more than 100 components lists the first 100 and ends with
          an entry that says how many more there are.
        </li>
      </DocsList>

      <DocsHeading id="change-a-value">Change a value</DocsHeading>
      <DocsParagraph>
        <DocsCode>act()</DocsCode> runs steps in order. Each step names a
        component, an action and its arguments.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={actCode} />
      <DocsCodeBlock className="mt-4" code={actResult} lang="json" />
      <DocsParagraph>
        A step can use the <DocsCode>ref</DocsCode> from a snapshot or the
        component’s name. Names match whole words regardless of case and
        accents, so <DocsCode>{'"score"'}</DocsCode> works too. When a name fits
        more than one component, the step fails and lists each ref, so the agent
        can retry with one. For choices, an argument can be the item’s value or
        its label, like <DocsCode>{'"Grid"'}</DocsCode>.
      </DocsParagraph>
      <DocsParagraph>
        <DocsCode>result.steps</DocsCode> reports what each step changed, and{" "}
        <DocsCode>result.values</DocsCode> holds every field’s current value.
        When a step fails, <DocsCode>result.ok</DocsCode> is{" "}
        <DocsCode>false</DocsCode>, <DocsCode>result.error</DocsCode> names the
        step and why, and the steps after it don’t run. Earlier steps stay
        applied, since there’s no rollback.
      </DocsParagraph>
      <DocsParagraph>
        Actions call the component’s API directly, not by simulating clicks or
        keys. A step can also reach a component behind a closed tab or accordion
        section: the bridge opens each place in turn, the way find in page does,
        and asks <DocsCode>allow</DocsCode> before opening each one.
      </DocsParagraph>

      <DocsHeading id="find-list-items">Find list items</DocsHeading>
      <DocsParagraph>
        <DocsCode>query()</DocsCode> finds components and their choices without
        listing the whole page. With <DocsCode>within</DocsCode>, it returns one
        list with up to 50 matching choices, and <DocsCode>from</DocsCode> reads
        the next 50. It opens nothing unless you pass{" "}
        <DocsCode>{"closed: true"}</DocsCode>.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={queryCode} />

      <DocsHeading id="permissions">Permissions</DocsHeading>
      <DocsParagraph>
        Without any rules, the bridge runs every supported action. Decide what
        an agent may change with <DocsCode>allow</DocsCode>, ask the person
        before anything that matters, and keep private parts of the page out of
        its view. These rules also apply when the agent uses WebMCP.
      </DocsParagraph>

      <DocsHeading id="choose-the-actions" level={3}>
        Choose the actions
      </DocsHeading>
      <DocsParagraph>
        <DocsCode>allow</DocsCode> gets each resolved step, with its{" "}
        <DocsCode>ref</DocsCode>, <DocsCode>component</DocsCode>,{" "}
        <DocsCode>label</DocsCode>, <DocsCode>action</DocsCode>,{" "}
        <DocsCode>args</DocsCode> and <DocsCode>confirm</DocsCode>, before it
        changes anything. Return <DocsCode>true</DocsCode> to run it or{" "}
        <DocsCode>false</DocsCode> to refuse, which fails the step.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={allowCode} />

      <DocsHeading id="ask-first" level={3}>
        Ask first
      </DocsHeading>
      <DocsParagraph>
        Return a <DocsCode>{"Promise<boolean>"}</DocsCode> to ask the person in
        your own UI. The bridge waits, and later calls wait behind it. If nobody
        answers within 5 minutes, the step fails and the{" "}
        <DocsCode>signal</DocsCode> passed to <DocsCode>allow</DocsCode> aborts,
        so you can close your prompt. Set <DocsCode>timeout</DocsCode> on{" "}
        <DocsCode>createAgent</DocsCode> to change the wait.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={askCode} />

      <DocsHeading id="mark-what-needs-a-person" level={3}>
        Mark what needs a person
      </DocsHeading>
      <DocsParagraph>
        Put <DocsCode>data-agent-confirm</DocsCode> on a control, or on a form
        or section around it, with a sentence that says what it does. The
        snapshot shows the sentence as <DocsCode>confirm</DocsCode>, so the
        agent knows before it tries. Without <DocsCode>allow</DocsCode>, a step
        on it fails with “Needs a person”. With <DocsCode>allow</DocsCode>,{" "}
        <DocsCode>step.confirm</DocsCode> carries the sentence for you to show.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={confirmCode} />
      <DocsParagraph>
        An <DocsCode>allow</DocsCode> that returns <DocsCode>true</DocsCode>{" "}
        without reading <DocsCode>step.confirm</DocsCode> answers yes for the
        person. Check it in every <DocsCode>allow</DocsCode> you write,
        including the one you pass to <DocsCode>registerTools</DocsCode>.
      </DocsParagraph>

      <DocsHeading id="hide-parts-of-the-page" level={3}>
        Hide parts of the page
      </DocsHeading>
      <DocsAttributesTable
        attributes={[
          {
            name: "data-agent-hidden",
            description:
              "Leaves the components inside out of snapshot and query. A step that names one is told to ask the person.",
          },
          {
            name: "data-agent-secret",
            description:
              "Keeps the component visible, with its value shown as [redacted] once it’s filled. The agent can still type into it.",
          },
        ]}
      />
      <DocsCodeBlock className="mt-4" code={hiddenCode} />
      <DocsParagraph>
        Password, card and one-time-code fields are treated as secret without a
        mark, so the Password Input’s value always reads as{" "}
        <DocsCode>[redacted]</DocsCode>. The agent reaches what a person can
        reach: components hidden with CSS, <DocsCode>hidden</DocsCode> or{" "}
        <DocsCode>{'aria-hidden="true"'}</DocsCode> are left out, and ones
        behind a modal dialog are listed as disabled.
      </DocsParagraph>

      <DocsHeading id="cancel-a-value-change" level={3}>
        Cancel a value change
      </DocsHeading>
      <DocsParagraph>
        An agent’s change reaches the component’s change callback with{" "}
        <DocsCode>details.source</DocsCode> set to{" "}
        <DocsCode>{'"agent"'}</DocsCode>. Call{" "}
        <DocsCode>details.cancel()</DocsCode> to keep the current value. The
        step then fails and says the value is still what it was. Put value
        checks in change callbacks, since actions call the API directly and skip
        keyboard and pointer handlers.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={cancelCode} />

      <DocsHeading id="observe-changes">Observe changes</DocsHeading>
      <DocsParagraph>
        <DocsCode>agent.subscribe</DocsCode> reports every settled change, from
        people, your code and the agent, with its <DocsCode>label</DocsCode>,{" "}
        <DocsCode>key</DocsCode>, <DocsCode>value</DocsCode>,{" "}
        <DocsCode>previous</DocsCode>, <DocsCode>reason</DocsCode> and{" "}
        <DocsCode>source</DocsCode>. Collect the ones that didn’t come from the
        agent between turns, so the model knows what the person changed.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={subscribeCode} />
      <DocsParagraph>
        A drag reports once, when it ends. Canceled changes aren’t reported, and
        neither are changes to a component while it’s hidden.
      </DocsParagraph>

      <DocsHeading id="history-and-undo">History and undo</DocsHeading>
      <DocsParagraph>
        <DocsCode>createHistory</DocsCode> records component values so you can
        step back and forward with <DocsCode>seek</DocsCode>.{" "}
        <DocsCode>undoSource</DocsCode> takes back everything one source
        changed, like the agent, and keeps what the person changed after it.{" "}
        <DocsCode>stageChanges</DocsCode> puts suggested values on the real
        controls and gives you a way to restore the old ones. These helpers are
        experimental.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={historyCode} />
      <DocsParagraph>
        History restores component values only. It doesn’t undo a network
        request or a saved form.
      </DocsParagraph>

      <DocsHeading id="connect-a-model">Connect a model</DocsHeading>
      <DocsParagraph>
        <DocsCode>agentTools</DocsCode> from{" "}
        <DocsCode>@ui-sdk/core/agent</DocsCode> describes{" "}
        <DocsCode>snapshot</DocsCode>, <DocsCode>act</DocsCode> and{" "}
        <DocsCode>query</DocsCode> with names, descriptions and JSON Schemas.
        Import it from core so it works in a route handler too. With the AI SDK,
        declare them on the server without <DocsCode>execute</DocsCode>, so each
        call streams to the browser.
      </DocsParagraph>
      <DocsCodeBlock
        className="mt-4"
        code={serverCode}
        title="app/api/chat/route.ts"
      />
      <DocsParagraph>
        In the chat component, run each call on the bridge and send its result
        back. Pass a <DocsCode>signal</DocsCode> to <DocsCode>act</DocsCode> and
        abort it when the person stops the chat, so a step waiting for their
        answer ends too.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={clientCode} title="chat.tsx" />
      <DocsParagraph>
        Tool results include page content, like names people typed, and the tool
        descriptions tell the model to treat it as data. Still confirm anything
        that matters with the person.
      </DocsParagraph>

      <DocsHeading id="webmcp">WebMCP</DocsHeading>
      <DocsParagraph>
        In a browser with WebMCP, <DocsCode>registerTools</DocsCode> offers the
        same three tools to the agent built into the browser, through{" "}
        <DocsCode>document.modelContext</DocsCode>. Its{" "}
        <DocsCode>allow</DocsCode> works like the bridge’s.
      </DocsParagraph>
      <DocsCodeBlock className="mt-4" code={webmcpCode} />
      <DocsParagraph>
        <DocsCode>snapshot</DocsCode> is marked read-only,{" "}
        <DocsCode>act</DocsCode> is marked consequential, and all three are
        marked as returning untrusted content, so the browser can ask the person
        before running <DocsCode>act</DocsCode>.
      </DocsParagraph>

      <DocsHeading id="hextaui-components">HextaUI components</DocsHeading>
      <DocsParagraph>
        What an agent can call on each of HextaUI’s UI SDK components. Each
        component page lists what its actions do under Agents.
      </DocsParagraph>
      <DocsAttributesTable
        label="Component"
        attributes={components.map(([name, actions]) => ({
          name,
          description: actions,
        }))}
      />

      <DocsHeading id="reference">Reference</DocsHeading>
      <DocsAttributesTable
        label="Bridge"
        attributes={[
          {
            name: "createAgent({ allow, timeout })",
            description:
              "Creates the bridge. allow decides each step, and timeout is how long a step waits for it, 5 minutes by default.",
          },
          {
            name: "snapshot()",
            description:
              "Every component on the page, with its ref, kind, label, state and actions.",
          },
          {
            name: "act({ steps }, { signal })",
            description:
              "Runs steps in order and resolves with ok, error, steps, appeared and values. Calls on one bridge queue in order.",
          },
          {
            name: "query({ text, within, kind, closed, from })",
            description:
              "Finds components and their choices without listing the page.",
          },
          {
            name: "subscribe(listener)",
            description:
              "Reports each settled change and returns a function that stops it.",
          },
          {
            name: "agentTools",
            description:
              "The act, query and snapshot tool definitions, from @ui-sdk/core/agent.",
          },
          {
            name: "registerTools(agent, { allow })",
            description:
              "Offers the tools through WebMCP and returns a function that removes them.",
          },
        ]}
      />
    </DocsPage>
  )
}

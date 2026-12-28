import type { Metadata } from "next"

import { BlockFrame } from "@/components/blocks/block-frame"
import { DocsCommand } from "@/components/docs/docs-command"
import {
  DocsCode,
  DocsList,
  DocsParagraph,
} from "@/components/docs/docs-content"
import { LegalLink } from "@/components/legal/legal-page"
import { CompareTable, MoreComparisons } from "@/components/site/compare"
import { InfoPage, InfoSection } from "@/components/site/info-page"
import { pageMetadata } from "@/lib/metadata"
import { formatPrice, planPrice } from "@/lib/pro/pricing"

const path = "/compare/shadcn-ai-chat-templates"

export const metadata: Metadata = pageMetadata({
  title: "shadcn AI chat templates and UI kits compared",
  description:
    "shadcn/ui AI chat templates and kits compared by what you get, price, license and backend, plus the states a chat has to handle before it ships.",
  path,
})

export default function Page() {
  return (
    <InfoPage
      back={{ href: "/compare", label: "Compare" }}
      path={path}
      cover
      footer={<MoreComparisons current={path} />}
      breadcrumbs={[
        { name: "Compare", path: "/compare" },
        {
          name: "shadcn AI chat templates",
          path: "/compare/shadcn-ai-chat-templates",
        },
      ]}
      title="shadcn/ui AI chat templates"
      lead="A shadcn/ui AI chat template is chat UI built from shadcn/ui components that you copy into your own project. Some give you pieces, some give you a whole app. This page compares seven options as of December 2026, and lists what a chat has to handle before you ship it."
    >
      <InfoSection title="The options at a glance">
        <CompareTable
          caption="shadcn/ui AI chat templates and kits"
          columns={[
            "What you get",
            "Price",
            "License",
            "Backend",
            "Sign-in and saved chats",
          ]}
          rows={[
            {
              label: "HextaUI",
              values: [
                "Finished chat screens and a complete chat app",
                `Free components, Pro from ${formatPrice(planPrice("solo"))} once`,
                "MIT components, paid Pro blocks, free Prompt Input",
                "Any, using AI SDK message parts",
                "No, connect your own",
              ],
            },
            {
              label: "shadcn/ui chatbot template",
              values: [
                "A minimal Next.js chat app",
                "Free",
                "MIT",
                "AI SDK, set up for Vercel AI Gateway",
                "No",
              ],
            },
            {
              label: "Vercel Chatbot",
              values: [
                "A full Next.js app with sign-in and a database",
                "Free",
                "Apache 2.0",
                "AI SDK",
                "Yes",
              ],
            },
            {
              label: "AI Elements (shadcn/ui)",
              values: [
                "Patterns you compose",
                "Free",
                "MIT",
                "AI SDK in the examples",
                "No",
              ],
            },
            {
              label: "assistant-ui",
              values: [
                "Chat primitives with state management",
                "Free, optional cloud",
                "MIT",
                "AI SDK, LangGraph or your own",
                "Saved chats with its optional cloud",
              ],
            },
            {
              label: "prompt-kit",
              values: ["Components for AI apps", "Free", "MIT", "Any", "No"],
            },
            {
              label: "shadcn-chatbot-kit",
              values: ["Chat components", "Free", "MIT", "AI SDK", "No"],
            },
          ]}
        />
      </InfoSection>

      <InfoSection title="How to choose">
        <DocsList>
          <li>
            You want the simplest free start for a standard chat app: the
            shadcn/ui chatbot template.
          </li>
          <li>
            You want sign-in, a database and saved chats included: Vercel
            Chatbot.
          </li>
          <li>
            You want free pieces and full control of the design: AI Elements
            from shadcn/ui, or prompt-kit.
          </li>
          <li>
            Your backend has complex chat state, such as LangGraph:
            assistant-ui.
          </li>
          <li>
            You want finished screens with the hard states handled, plus
            settings pages for your AI product: HextaUI.
          </li>
        </DocsList>
        <DocsParagraph>
          They mix well. Most of them copy shadcn/ui source into your project
          and share the same theme tokens, so you can keep one and replace a
          single piece with another. For example, keep the Vercel Chatbot
          backend and swap its composer for Prompt Input, which reads the same{" "}
          <DocsCode>useChat</DocsCode> status.
        </DocsParagraph>
      </InfoSection>

      <InfoSection title="Try HextaAI, the complete chat app">
        <div className="mt-4">
          <BlockFrame name="hexta-ai" title="HextaAI" lazy />
        </div>
      </InfoSection>

      <InfoSection title="HextaUI">
        <DocsParagraph>
          HextaUI is a component library for shadcn/ui with Pro blocks for AI
          products. <LegalLink href="/blocks/hexta-ai">HextaAI</LegalLink> is
          the complete chat app built from them: a chat sidebar, a{" "}
          <LegalLink href="/blocks/chat-thread">chat thread</LegalLink> with
          versions and checkpoints, thinking with sources, tool calls with
          approvals, artifacts beside the chat, streamed Markdown and voice
          mode. The blocks handle the states on the list below, and each one
          also works on its own. Choose it when you want the screens finished
          and would rather spend your time on the product.
        </DocsParagraph>
        <DocsParagraph>
          HextaUI doesn’t include sign-in, a database or chat storage, so you
          connect your own. Its AI blocks are paid, apart from Prompt Input. For
          a standard chat app, a free template is the better choice. See{" "}
          <LegalLink href="/pricing">pricing</LegalLink>.
        </DocsParagraph>
        <DocsParagraph>
          The composer,{" "}
          <LegalLink href="/blocks/prompt-input">Prompt Input</LegalLink>, is
          free. Install it without an account:
        </DocsParagraph>
        <DocsCommand
          className="mt-4"
          mode="dlx"
          packages={[
            "shadcn@latest",
            "add",
            "https://hextaui.com/r/pro/prompt-input.json",
          ]}
        />
      </InfoSection>

      <InfoSection title="shadcn/ui chatbot template">
        <DocsParagraph>
          <LegalLink href="https://github.com/shadcn-ui/chatbot-template">
            shadcn/ui’s chatbot template
          </LegalLink>{" "}
          is a minimal Next.js app with streaming, tool calls, web search and
          questions the model can ask you. Choose it when you want the simplest
          free start. It has no sign-in or saved chats, and its chat route is
          public, so add sign-in and rate limits before you launch.
        </DocsParagraph>
      </InfoSection>

      <InfoSection title="Vercel Chatbot">
        <DocsParagraph>
          <LegalLink href="https://github.com/vercel/chatbot">
            Vercel Chatbot
          </LegalLink>
          , formerly called AI Chatbot, is a complete Next.js app with sign-in,
          a Postgres database, saved chats and the AI SDK. Choose it when you
          want a working product to deploy today and are happy with its design
          and its stack.
        </DocsParagraph>
      </InfoSection>

      <InfoSection title="AI Elements">
        <DocsParagraph>
          <LegalLink href="https://ui.shadcn.com/docs/ai-elements">
            AI Elements from shadcn/ui
          </LegalLink>{" "}
          is a set of patterns, such as Chat, Message, Tool and Prompt Input,
          that you copy into your project. It replaces{" "}
          <LegalLink href="https://elements.ai-sdk.dev">
            Vercel’s AI Elements
          </LegalLink>
          , which Vercel set to be deprecated at the end of November 2026.
          Choose it when you want free, well-made pieces and plan to build the
          screens yourself. See{" "}
          <LegalLink href="/compare/ai-elements">
            HextaUI vs AI Elements
          </LegalLink>{" "}
          for a piece-by-piece comparison.
        </DocsParagraph>
      </InfoSection>

      <InfoSection title="assistant-ui">
        <DocsParagraph>
          <LegalLink href="https://github.com/assistant-ui/assistant-ui">
            assistant-ui
          </LegalLink>{" "}
          is a React library of chat primitives, such as a thread and a
          composer, with runtimes that manage chat state for the AI SDK,
          LangGraph or your own backend. Choose it when the hard part is state
          rather than the interface, for example an agent on LangGraph.
        </DocsParagraph>
      </InfoSection>

      <InfoSection title="prompt-kit and shadcn-chatbot-kit">
        <DocsParagraph>
          <LegalLink href="https://github.com/ibelick/prompt-kit">
            prompt-kit
          </LegalLink>{" "}
          and{" "}
          <LegalLink href="https://github.com/Blazity/shadcn-chatbot-kit">
            shadcn-chatbot-kit
          </LegalLink>{" "}
          are free component kits that install with the shadcn CLI. They are a
          good fit for a small chat inside a larger app, where you need a
          message list, a prompt box and Markdown, and little else.
        </DocsParagraph>
      </InfoSection>

      <InfoSection title="What a chat template has to handle">
        <DocsParagraph>
          The message list and the composer take an afternoon. The states around
          them take weeks. Check a template against this list before you choose
          it:
        </DocsParagraph>
        <DocsList>
          <li>
            Streaming that reads smoothly, without half-typed Markdown, broken
            tables or unclosed code fences on screen.
          </li>
          <li>
            Stop, retry and a reply that fails halfway, each with its own
            message and next step.
          </li>
          <li>
            Editing an earlier message or regenerating a reply, without losing
            the version that was there before.
          </li>
          <li>
            Scrolling that follows new text until the reader scrolls up, and a
            way back down.
          </li>
          <li>
            Tool calls that show what the model did, and approvals that can
            pause a reply until someone answers.
          </li>
          <li>
            Attachments with upload progress, failures and retry, plus pasted
            text and dropped files.
          </li>
          <li>
            A composer that doesn’t send halfway through Japanese, Chinese or
            Korean input, and keeps the draft if the page reloads.
          </li>
          <li>
            An empty state, a chat history, and a layout that still works on a
            phone with the keyboard open.
          </li>
        </DocsList>
      </InfoSection>
    </InfoPage>
  )
}

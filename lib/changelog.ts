type ChangelogEntry = {
  date: string
  title: string
  body: string[]
  highlights?: string[]
  added?: string[]
  changed?: string[]
  removed?: string[]
}

const changelogGroups = [
  { key: "added", heading: "Added" },
  { key: "changed", heading: "Changed" },
  { key: "removed", heading: "Removed" },
] as const

const changelog: ChangelogEntry[] = [
  {
    date: "2027-01-02",
    title: "Credits: charge for AI usage without overspending",
    body: [
      "A new Pro block for AI products that sell credits. It holds the cost before each model call, settles the real cost when the reply ends and shows people where their credits went.",
    ],
    highlights: [
      "New Pro block: Credits, with the balance, the usage page, top-ups and the Postgres ledger behind them.",
      "Two requests at once can't spend the same credits.",
    ],
    added: [
      "Credits: a usage page that shows the balance through the cycle and which models and features used it, a note when credits run low or out, and a dialog to buy more.",
      "Credits on the server: a Postgres ledger, plan cycles, spend caps, prices for 12 models, and examples for the AI SDK, Stripe and Dodo Payments.",
      "Credits for admins: who used the most, a cap per account, and every charge with a CSV export.",
    ],
    changed: ["Dialog: a dialog without a footer no longer scrolls by 4px."],
    removed: [
      "The UPI price for India. Everyone now sees the same price and can pay by card, UPI or any other method Dodo offers.",
    ],
  },
  {
    date: "2027-01-01",
    title: "UI SDK beta.26 and four new UI SDK components",
    body: [
      "The UI SDK components now run on `@ui-sdk/react` 0.1.0-beta.26, with four new components and full API docs. They are still labelled beta, like UI SDK itself.",
      "If you copied a UI SDK component before, install beta.26 and copy the component again, because several parts changed with the new release.",
    ],
    added: [
      "Meter for credits, context windows and storage, Stepper for checkouts and setup wizards, Listbox for choices that stay in view, and Waterfall for traces, agent runs and network requests.",
      "A getting started guide and an agent bridge guide for UI SDK, with the actions an agent can call on each component.",
      "The UI SDK docs pages cover controllers, change details, agent actions and server rendering, where a component has them.",
      "Segmented Control: `followHover` moves the indicator under the pointer.",
    ],
    changed: [
      "UI SDK components need `@ui-sdk/react` and `@ui-sdk/core` 0.1.0-beta.26.",
      "Image Cropper handles sit beside the selection, and the Segmented Control indicator stays hidden until it is placed.",
      "The UI SDK section comes right after Getting started in the docs sidebar.",
      "The three UI SDK blog posts note what changed in beta.26.",
    ],
  },
  {
    date: "2026-12-28",
    title: "Borderless, smaller controls and a new site",
    body: [
      "Components now stand apart from the page with a soft fill instead of an outline, and controls are one size smaller. The website is redesigned to match.",
      "Components you already copied don't change. If you update one, update the theme too, because the new styles read new theme tokens.",
    ],
    added: [
      "Theme tokens for fills: `control`, `control-hover`, `control-active`, `control-off`, `control-muted`, `control-edge`, `panel`, `raised` and `popover-edge`.",
      "Card: content that comes with its own header or actions sits in a raised inner box.",
      "Homepage: a headline you can play with, a weekend timeline, a live agent demo, and block picks by what you're building.",
    ],
    changed: [
      "Controls are 32px tall instead of 36px, and 40px on touch screens. Set `--control-h: 2.25rem` to get the old height back.",
      "Inputs, selects, cards, alerts and neutral buttons have no outline. Set `--control-edge: var(--input)` to bring outlines back on controls. They also appear when the system asks for more contrast.",
      "Neutral buttons read `--control` instead of `--secondary`. If you tinted `--secondary`, set `--control` as well.",
      "Docs and block pages show the demo first, and the sidebar groups components by category.",
      "New pricing page. Prices are the same.",
    ],
    removed: [
      "The free tools (Theme Editor, Page Builder and Testimonial Wall), the research pages and the sponsor page. Their old links now go to a related page.",
    ],
  },
  {
    date: "2026-12-25",
    title: "Every Pro block, polished",
    body: [
      "All 55 Pro blocks have now been reviewed, reworked and tested by hand.",
      "We tested on desktop and in iPhone Safari on the simulator. If you already copied a block, read the changes for it below before you update, because a few defaults and examples are different.",
    ],
    highlights: [
      "Touch, typing and menus work better on phones.",
      "New server examples for Hexta AI, Image Studio, Memory, Model Compare, Models and Diff Review.",
      "Already using a block? Some examples had bugs, so read its changes and copy the fixed files.",
    ],
    added: [
      "Server examples for Hexta AI, Image Studio, Memory, Model Compare, Models and Diff Review, plus route examples for API Keys and a sign-in window example for Integrations.",
      "Integrations: paste `mcpServers` JSON with several servers at once, connect a second account, and undo a change to a whole group of tools.",
      "Memory: press a source to see the original words and who said them. `onRefresh`, `onExport` and `clearMemoryDrafts` are new.",
      "Models: custom models can be edited, and two admins can save at the same time.",
      "Artifact: hold Before on the Preview tab to see the previous version in place.",
      "Workflow, Model Compare, Image Studio, Integrations, Memory and Prompt Library pages are translated into six languages.",
    ],
    changed: [
      "Integrations: read-only tools now ask first unless the connection is marked `trusted: true`. Choices people already saved stay.",
      "Artifact: previews run offline by default. List the hosts an app loads files from in `allowedHosts`.",
      "Markdown: remote images no longer load by themselves. Allow them with `allowedImageHosts`.",
      "API Keys: Revoke sends its request at once, and Undo is optional. Replace a copied `usage-server.tsx`.",
      "Billing: extra usage goes on the next bill, currencies without decimals show correctly, and Pay asks before it charges.",
      "Profile: the Verified label needs `emailVerified`. Copy the examples again, because the old ones could write to the wrong account.",
      "Security: recovery codes that aren't saved yet stay when you change section. Copy `usage-basic.tsx` again, because the old one could lose them.",
      "Hexta AI: copy `usage-ai-sdk.tsx` and `parts.ts` again, so edits to a plan reach the model.",
      "Model Compare: a vote that fails to save stays and offers Try again. Copy the save example again, because the old one never saved.",
      'Diff Review: copy the usage files again, and set `status: "added"` on new files that have an empty `before`.',
      "Prompt Library: a new prompt can't overwrite a teammate's prompt with the same title.",
      "Image Studio: a paid action runs once per press, and region editing gets redo and transparent masks.",
      "Phones: menus in Prompt Input and Prompt Library open beside what you type, search results in Integrations stay above the keyboard, and the save bar no longer covers the field you're in.",
      "Dialog, Sheet and Drawer: a double click on the button that opens one no longer closes it again.",
      "Dialog, Alert Dialog, Drawer and Sheet footer buttons, and tabs, are 44px tall on phones.",
    ],
  },
  {
    date: "2026-12-22",
    title: "UPI prices for India and safer tool approvals",
    body: [
      "Pro can now be paid by UPI in India at a lower price until January 28. The Integrations and Tool Calls docs move to the AI SDK's current approval setting, and the chat template comparison is rewritten.",
    ],
    highlights: [
      "Pay for Pro by UPI in India: Solo is ₹2,999 and Team is ₹14,999 until January 28.",
      "Integrations and Tool Calls use the AI SDK’s current approval setting.",
      "Turn What’s new announcements off from your account page.",
    ],
    added: [
      "UPI checkout in India: Solo is ₹2,999 and Team is ₹14,999, including GST, until January 28.",
      "Account: a What's new switch turns off announcements on the site.",
    ],
    changed: [
      "Integrations: the approvals example uses the AI SDK's `toolApproval` instead of the deprecated `needsApproval`. `toolsFor` now returns `tools` and `toolApproval`, so pass both to `streamText` when you update.",
      "Tool Calls: the docs explain approvals with `toolApproval`.",
      "Compare: the shadcn AI chat templates page opens with the table and picks, adds shadcn/ui's chatbot template and prices, and says what HextaUI leaves out.",
    ],
  },
  {
    date: "2026-12-15",
    title: "A calmer Cart and Address Form",
    body: [
      "Two Pro blocks got a full polish pass, with fixes for checkout, undo and address search. The Storefront and Checkout blocks share these parts, so they get the same changes.",
    ],
    highlights: [
      "Cart: remove every sold-out item at once, and undo any of them.",
      "Address Form: each error shows once, under its field.",
      "Checkout waits for pending cart changes and says why when one is refused.",
    ],
    added: [
      "Cart: a truck rides the free shipping bar, then turns into a check when you reach the threshold.",
      "Cart: a Remove button beside the sold-out warning clears every sold-out item at once, each with Undo.",
      "Address Form: fields filled by a suggestion or a postal code light up for a moment, so people can see what changed.",
    ],
    changed: [
      "Cart: Checkout waits for pending changes and stops with the reason when one is refused.",
      "Cart: the Undo row leaves on time after a mouse or touch removal, and waits while the tab is hidden.",
      "Cart: suggestions are compact cards that fade at the edges, long names wrap to two lines, and the full page no longer scrolls sideways on phones.",
      "Address Form: each error shows once, under its field, and focus moves to the first one.",
      "Address Form: anything typed while a suggestion loads is kept, and a reset cancels a pending search.",
    ],
    removed: [
      "Cart: Continue shopping in the drawer footer. It stays in the empty bag and on the full cart page.",
      "Address Form: the error summary above the fields. The errorSummary label is still accepted but no longer shown.",
    ],
  },
  {
    date: "2026-11-14",
    title: "Seven more UI SDK components",
    body: [
      "The UI SDK set grows from six components to thirteen, with the form inputs HextaUI didn't have before, a Segmented Control and a Timeline. All thirteen now run on `@ui-sdk/react` 0.1.0-beta.2.",
    ],
    highlights: [
      "Seven new components: File, Password, Number, Time and Date Input, Segmented Control and Timeline.",
      "All thirteen UI SDK components run on `@ui-sdk/react` 0.1.0-beta.2.",
    ],
    added: [
      "File Input: a drop zone and file list with type and size checks, reasons for rejected files, image previews and a compact variant for chat composers.",
      "Password Input: show and hide, a Caps Lock hint and an optional strength meter.",
      "Number Input: stepper buttons that repeat while held, currency, percent and unit formats in any locale, drag to scrub and the mouse wheel.",
      "Time Input and Date Input: typed segments, 12- and 24-hour clocks, seconds, min and max, and any locale, including right-to-left.",
      "Segmented Control: a sliding indicator, three sizes, icon-only items, full width, a vertical layout and disabled items.",
      "Timeline: vertical and horizontal layouts, statuses, timestamps and icon markers, with examples for agent steps and activity feeds.",
    ],
    changed: ["UI SDK components now use `@ui-sdk/react` 0.1.0-beta.2."],
  },
  {
    date: "2026-11-13",
    title: "Styled components for Vercel's UI SDK",
    body: [
      "Vercel's UI SDK came out this week with unstyled components. HextaUI now has six of them styled and ready to copy in, as a beta set beside the Base UI components, plus three hands-on guides on the blog. The components also document Base UI 1.9, and Solo owners can move to Team in one click.",
    ],
    highlights: [
      "Six styled UI SDK components: Color Picker, Token Input, Rating, Tree, Image Cropper and Date Picker.",
      "Three hands-on UI SDK guides on the blog.",
      "Move from Solo to Team in one click and pay only the difference.",
    ],
    added: [
      "UI SDK (beta): six components built on `@ui-sdk/react` 0.1.0-beta.1, pinned to that version and installed from the registry like any other component.",
      "Color Picker: a color area, hue and alpha sliders, typed values, preset swatches and an eyedropper, inline or in a popover.",
      "Token Input: a text field with inline tokens such as mentions and files, and a suggestion menu that opens on a trigger character.",
      "Rating: half stars, keyboard input and a read-only average.",
      "Tree: file paths, checkboxes and branches that load when opened.",
      "Image Cropper: drag handles, an avatar frame, rotate and flip.",
      "Date Picker: typed dates, ranges, presets, min and max dates, and any locale, including right-to-left.",
      "Blog: Styling Vercel's UI SDK with Tailwind, covering data-slot, state attributes and enter and exit animations.",
      "Blog: UI SDK vs Base UI vs Radix, which headless library to pick for shadcn-style components.",
      "Blog: Make your React app operable by AI agents with UI SDK and WebMCP.",
      "Blog posts can show figures with captions, diagrams and dark-mode images, in every language.",
    ],
    changed: [
      "Accordion and Collapsible: disabled triggers are now natively disabled, so Tab skips them. Accordion triggers expose `data-index`.",
      "Upgrade from Solo to Team in one click from your account. You pay only the difference from what you paid for Solo.",
      "Pro is now $79 for Solo and $249 for Team. The early-bird price ended on 12 November.",
      "Docs: the UI SDK components are listed first in the sidebar.",
    ],
  },
  {
    date: "2026-10-29",
    title: "Workflow, Model Compare and four more AI blocks",
    body: [
      "Six new Pro blocks for AI apps, from a node canvas that runs your workflow step by step to the page where people edit what the assistant remembers. Pro was $49 once at the time.",
    ],
    highlights: [
      "Six new Pro blocks: Workflow, Model Compare, Prompt Library, Memory, Integrations and Image Studio.",
      "Free tools: a theme editor, a page builder and a testimonial wall.",
      "Pages load 41–61% less JavaScript.",
    ],
    added: [
      "Workflow: a node canvas for chaining steps into an AI workflow and watching it run.",
      "Model Compare: send one prompt to two to four models and compare answers, speed and cost side by side, with diffs, blind voting and follow-ups.",
      "Prompt Library: saved prompts with variables that drop straight into the composer, with fill-in forms, slash commands, version history and shared prompts.",
      "Memory: where people see and edit what an assistant remembers, grouped by category with the chats it came from.",
      "Integrations: the Connections page for MCP servers and built-in integrations, with sign-in, failing servers and per-tool permissions.",
      "Image Studio: a prompt-to-image workspace where results come into focus as the model works.",
      "Free tools: a theme editor, a page builder and a testimonial wall, at hextaui.com/tools.",
    ],
    changed: [
      "Pages load 41–61% less JavaScript.",
      "Every block page has a one-line Pro offer with direct checkout under the preview.",
    ],
  },
  {
    date: "2026-10-21",
    title: "E-commerce blocks",
    body: [
      "23 new Pro blocks for online stores, from the product page to the merchant admin, plus a complete Storefront and Commerce Dashboard built from them. Every demo now keeps its scenarios and test data in a floating panel instead of the page.",
    ],
    highlights: [
      "23 new Pro blocks for online stores, from the product page to the merchant admin.",
      "Complete Storefront and Commerce Dashboard templates built from them.",
      "Pro blocks are in the ⌘K search.",
    ],
    added: [
      "Storefront blocks: Price, Variant Picker, Product Gallery, Product Card, Product Filters, Product Search and Reviews, sharing one product model with per-combination stock, sold-out sizes that still take back-in-stock emails, and prices for any currency.",
      "Checkout blocks: Cart with undo and rollback, Order Summary with stacked discount codes, an Address Form that adapts to 16 countries, Shipping Methods with delivery dates, Payment with card checks and bank verification, a one-page Checkout and Order Status with tracking and returns.",
      "Admin blocks: Orders Table, Order Detail with a clear timeline, Refund with exact line-item math, Product Editor with a variant grid, Inventory with adjust-by edits, Discount Builder with a live checkout preview, and Sales Overview.",
      "Storefront and Commerce Dashboard: complete store and admin templates with routing and shared state, built only from the blocks above.",
      "Save Bar: a floating unsaved-changes bar that morphs between dirty, saving, saved and error like a Dynamic Island. Settings, Product Editor, Inventory and Discount Builder use it.",
      "Pro blocks are now in the ⌘K search, down to their parts, props and usage examples.",
    ],
    changed: [
      "Sidebar: collapsible menu groups, icon-mode flyouts, badges with counts and a dismissible footer card.",
      "Table: sticky headers stay above pinned columns while scrolling.",
      "Block docs keep the sidebar's scroll position when you switch blocks, and translated block pages now have the sidebar.",
    ],
  },
  {
    date: "2026-10-15",
    title: "Stack Trace, Test Results and Subagents",
    body: [
      "Three new Pro blocks for what coding agents run into: crashes, test runs and work handed to other agents. Chat Thread gets restore points, and Code Block's terminal speaks ANSI.",
    ],
    highlights: [
      "Three new Pro blocks: Stack Trace, Test Results and Subagents.",
      "Chat Thread: restore an earlier point in a chat, and undo it.",
      "Code Block: the terminal shows ANSI colors, live progress and real links.",
    ],
    added: [
      "Stack Trace: an error view for failed commands, tool calls and tests. It parses Node, browser, Bun, Deno and Python stacks, folds framework frames, shows the failing line, follows the cause chain, and adds open in editor and Ask to fix.",
      "Test Results: an agent's test run that streams tests into their files, then folds into a summary such as “118 passed, 2 failed in 4.2s”, with word-level Expected/Received diffs, stacks, filters, Rerun failed and Ask to fix, plus Vitest, Jest, Playwright and JUnit adapters.",
      "Subagents: show the work an agent hands to other agents, one line per run, with live activity, parallel progress, Stop, Retry and an AI SDK adapter for streamed subagent messages.",
    ],
    changed: [
      "Chat Thread: checkpoints are now restore points. Restore says how many messages go and which files revert, offers conversation and code or conversation only, puts your message back in the composer, and can be undone from a toast.",
      "Code Block: CodeTerminal renders ANSI colours and styles, settles \\r progress bars, turns OSC 8 links into real links, and adds a live Running status, a Clear action and Show all for long output.",
      "Prompt Input's context ring breaks AI SDK usage into input, cached, output and reasoning tokens, shows the cost from your pricing, and offers to compact the conversation near the limit.",
      "Progress takes `segments` to split the fill into parts, such as passed, failed and skipped tests.",
      "HextaAI: failed commands open in Stack Trace, test runs stream into Test Results, task calls run as Subagents, and every reply leaves a restore point you can undo.",
    ],
  },
  {
    date: "2026-10-08",
    title: "Settings blocks, Diff Review and Artifact",
    body: [
      "11 new Pro blocks, a Team plan, a free Prompt Input, and a round of touch and focus fixes across the components.",
    ],
    highlights: [
      "11 new Pro blocks: nine settings pages, Diff Review and Artifact.",
      "A Team plan for up to 10 developers.",
      "Prompt Input is free, with no account needed.",
    ],
    added: [
      "Settings blocks for AI products: a Settings shell plus Profile, Appearance, Models, Notifications, API keys, Billing, Security and Team pages.",
      "Diff Review: review an agent's edits across files, accept or reject each change, comment on lines and send them back to the agent, with unified and split views.",
      "Artifact: the panel beside a chat for generated pages, documents and code, with a sandboxed preview and versions you can compare and restore. HextaAI now opens artifacts from its chat.",
      "Team plan for up to 10 developers on one invoice. Add and remove teammates by email from your account, and keep one shared token in CI.",
      "Prompt Input is free. Install it with no account or token, and see how a Pro block holds up before you buy.",
      "Release emails for new changelog entries, with one-click unsubscribe and a switch on your account page.",
      "A sponsor slot under the table of contents on docs and block pages, from /sponsor.",
      "Button: a ghost-destructive variant for quiet row actions like Sign out or Remove.",
      "This changelog, and Pricing in the header.",
    ],
    changed: [
      "Pro is now split into Solo and Team plans. The early-bird price ends on 30 November 2026.",
      "Refunds now run 30 days, up from 14, no questions asked.",
      "Code Block lines gain gutter bars, a comment slot and hanging indents, and Prompt Input's effort slider has a labelled standalone variant.",
      "Code is set in Paper Mono.",
      "Button: xs and sm sizes get larger hit areas on touch screens without changing how they look.",
      "Switch: controlled switches flip right away, and the spinner only shows when saving takes longer than 400ms.",
      "Collapsible keeps sticky content pinned while it animates, and Resizable stops animating with reduced motion.",
      "Focus rings stay visible inside scrolling Tabs, Navigation Menu, Table and the docs table of contents.",
    ],
  },
  {
    date: "2026-10-07",
    title: "Agent harness for Prompt Input",
    body: [
      "Prompt Input learned to drive coding agents, the homepage went live, and the whole site became readable by AI agents.",
    ],
    highlights: [
      "Prompt Input can drive coding agents, with pickers for mode, folder and model.",
      "Agents can read every page as Markdown.",
      "The homepage runs four Pro blocks live.",
    ],
    added: [
      "Prompt Input: an inset footer for agent harnesses, with pickers for the mode, where it runs and which folder it works in, plus one control for the model and effort.",
      "Grid, one-per-row and list views on Components and Blocks.",
      "Agents can read every page as Markdown, plus an OpenAPI spec, /pricing.md, per-section llms.txt files, read-only WebMCP tools and an Agent Plugin.",
    ],
    changed: [
      "The homepage now runs four Pro blocks and a set of component demos live.",
      "Previews load as they come into view, and pages with block previews no longer freeze while scrolling.",
      "Upgraded to Next.js 16.4.",
    ],
    removed: ["/auth.md. Authentication is documented in the API reference."],
  },
  {
    date: "2026-10-06",
    title: "HextaUI Pro",
    body: [
      "The first Pro blocks, accounts to unlock them, and a batch of new component options.",
    ],
    highlights: [
      "The first 11 Pro blocks, from Chat Thread to the full Hexta AI assistant.",
      "Accounts with GitHub or Google sign-in.",
      "New shapes and sizes for Badge, Button, Toggle and Card.",
    ],
    added: [
      "11 Pro blocks: Chat Thread, Chat Sidebar, Prompt Input, Streaming Text, Thinking, Tool Calls, Agent Todos, Code Block, Markdown, Voice Mode and the full Hexta AI assistant.",
      "Block pages with an overview, anatomy, API reference, keyboard map, accessibility notes and AI SDK examples. Install with the shadcn CLI.",
      "Sign in with GitHub or Google. Accounts with the same verified email are linked.",
      "Privacy, terms, refund and Pro license pages.",
      "Badge: muted appearance and pill shape. Button and Toggle: pill shape. Button: icon-xl size.",
      'DropdownMenu: indicator="end" for checkbox and radio items. Card: flush size. Sidebar: gap and full-screen mobile options.',
      "A text-shimmer utility with reduced-motion and forced-colors fallbacks.",
    ],
    changed: [
      "HoverCard keeps the side it first opened on instead of flipping when space runs out.",
      "Apple devices use the system font. Everything else keeps Inter.",
      "Analytics only load after you allow them in the cookie banner.",
    ],
  },
  {
    date: "2026-10-05",
    title: "HextaUI v2",
    body: ["The component library, rebuilt on Base UI and Tailwind CSS v4."],
    highlights: [
      "Every component rebuilt on Base UI and Tailwind CSS v4.",
      "The @hextaui shadcn registry, and docs with live examples for every state.",
      "A hosted MCP server and Markdown docs for AI coding agents.",
    ],
    added: [
      "Tests for every component, and docs with live examples for every state.",
      "The @hextaui shadcn registry.",
      "A hosted MCP server, llms.txt and Markdown docs for AI coding agents.",
    ],
  },
]

export { changelog, changelogGroups, type ChangelogEntry }

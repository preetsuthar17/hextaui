import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxItemIndicator,
  ListboxSeparator,
} from "@/components/ui/ui-sdk-listbox"

const groups = [
  {
    label: "Search",
    tools: [
      { value: "web", label: "Web search" },
      { value: "docs", label: "Your docs" },
    ],
  },
  {
    label: "Actions",
    tools: [
      { value: "email", label: "Send email" },
      { value: "calendar", label: "Create events" },
      { value: "payments", label: "Refund orders" },
    ],
  },
]

function UiSdkListboxGroups() {
  return (
    <Listbox
      aria-label="Tools the agent can use"
      multiple
      defaultValue={["web", "docs"]}
      className="max-w-xs"
    >
      {groups.map((group, index) => (
        <ListboxGroup key={group.label}>
          {index > 0 && <ListboxSeparator />}
          <ListboxGroupLabel>{group.label}</ListboxGroupLabel>
          {group.tools.map((tool) => (
            <ListboxItem key={tool.value} value={tool.value}>
              {tool.label}
              <ListboxItemIndicator />
            </ListboxItem>
          ))}
        </ListboxGroup>
      ))}
    </Listbox>
  )
}

export { UiSdkListboxGroups }

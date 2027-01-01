import {
  Listbox,
  ListboxItem,
  ListboxItemIndicator,
} from "@/components/ui/ui-sdk-listbox"

const scopes = [
  { value: "read", label: "Read repositories" },
  { value: "write", label: "Write pull requests" },
  { value: "admin", label: "Manage settings", disabled: true },
]

function UiSdkListboxReadOnly() {
  return (
    <div className="grid w-full max-w-lg gap-6 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <span id="listbox-scopes" className="text-sm font-medium">
          Agent access
        </span>
        <Listbox
          aria-labelledby="listbox-scopes"
          multiple
          defaultValue={["read"]}
        >
          {scopes.map((scope) => (
            <ListboxItem
              key={scope.value}
              value={scope.value}
              disabled={scope.disabled}
            >
              {scope.label}
              <ListboxItemIndicator />
            </ListboxItem>
          ))}
        </Listbox>
      </div>
      <div className="flex flex-col gap-2">
        <span id="listbox-granted" className="text-sm font-medium">
          Granted by your admin
        </span>
        <Listbox
          aria-labelledby="listbox-granted"
          multiple
          readOnly
          defaultValue={["read", "write"]}
        >
          {scopes.map((scope) => (
            <ListboxItem key={scope.value} value={scope.value}>
              {scope.label}
              <ListboxItemIndicator />
            </ListboxItem>
          ))}
        </Listbox>
      </div>
    </div>
  )
}

export { UiSdkListboxReadOnly }

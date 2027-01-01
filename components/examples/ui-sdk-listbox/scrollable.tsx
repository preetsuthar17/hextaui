import {
  Listbox,
  ListboxItem,
  ListboxItemIndicator,
} from "@/components/ui/ui-sdk-listbox"

const languages = [
  "Arabic",
  "Bengali",
  "Chinese",
  "Dutch",
  "English",
  "French",
  "German",
  "Hindi",
  "Indonesian",
  "Italian",
  "Japanese",
  "Korean",
  "Polish",
  "Portuguese",
  "Spanish",
  "Swahili",
  "Turkish",
  "Vietnamese",
]

function UiSdkListboxScrollable() {
  return (
    <Listbox
      aria-label="Reply language"
      defaultValue="Portuguese"
      className="max-h-56 max-w-xs"
    >
      {languages.map((language) => (
        <ListboxItem key={language} value={language}>
          {language}
          <ListboxItemIndicator />
        </ListboxItem>
      ))}
    </Listbox>
  )
}

export { UiSdkListboxScrollable }

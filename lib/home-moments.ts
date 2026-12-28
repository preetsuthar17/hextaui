const homeMoments = [
  { name: "streaming", line: "Someone hits stop mid-reply.", wide: false },
  {
    name: "tool-calls",
    line: "The agent wants to run a command.",
    wide: true,
  },
  { name: "voice-mode", line: "They would rather talk.", wide: false },
  { name: "diff-review", line: "It just edited seven files.", wide: true },
  { name: "agent-todos", line: "The plan changes mid-run.", wide: false },
  { name: "thinking", line: "The model needs a minute.", wide: true },
  { name: "prompt-input", line: "They paste in three files.", wide: false },
]

function getMomentPath(name: string) {
  return `/moments/4/${name}`
}

export { getMomentPath, homeMoments }

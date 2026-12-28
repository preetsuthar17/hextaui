import fs from "node:fs"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "..")
const blocksDir = path.join(root, "pro/blocks")
const outDir = path.join(root, "out")
const sourceSyntax = /className="|from "|function |=> |const |return \(/

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })
}

function sourceLines(file: string) {
  const lines: string[] = []
  let inTemplate = false
  for (const raw of fs.readFileSync(file, "utf8").split("\n")) {
    const startsInTemplate = inTemplate
    const ticks = (raw.match(/(?<!\\)`/g) ?? []).length
    if (ticks % 2 === 1) inTemplate = !inTemplate
    if (startsInTemplate || ticks > 0) continue
    const line = raw.trim()
    if (line.length >= 24 && sourceSyntax.test(line)) lines.push(line)
  }
  return lines
}

function isSource(file: string) {
  return /\.(ts|tsx)$/.test(file) && !file.includes(`${path.sep}generated`)
}

if (!fs.existsSync(blocksDir) || !fs.existsSync(outDir)) {
  process.exit(0)
}

const publicSource = ["app", "components", "hooks", "lib"]
  .map((dir) => path.join(root, dir))
  .filter((dir) => fs.existsSync(dir))
  .flatMap(walk)
  .filter(isSource)
  .concat(
    walk(blocksDir).filter(
      (file) => isSource(file) && path.basename(file).startsWith("usage")
    )
  )
  .map((file) => fs.readFileSync(file, "utf8"))
  .join("\n")

const needles = new Set(
  walk(blocksDir)
    .filter(
      (file) =>
        isSource(file) &&
        !path.basename(file).startsWith("usage") &&
        !/\.test\.tsx?$/.test(file)
    )
    .flatMap(sourceLines)
)

function candidates(text: string) {
  return text
    .split(/\r?\n|\\n/)
    .map((segment) =>
      segment
        .replace(/\\(["\\])/g, "$1")
        .replace(/^"(?:content|code)"\s*:\s*"/, "")
        .trim()
    )
    .filter((segment) => segment.length >= 24)
}

const publicLines = new Map<string, boolean>()

function isPublic(line: string) {
  let known = publicLines.get(line)
  if (known === undefined) {
    known = publicSource.includes(line)
    publicLines.set(line, known)
  }
  return known
}

const leaks = walk(outDir)
  .filter((file) => /\.(html|js|txt|json|md|css|xml|svg|rsc|map)$/.test(file))
  .flatMap((file) =>
    candidates(fs.readFileSync(file, "utf8"))
      .filter((segment) => needles.has(segment) && !isPublic(segment))
      .map((segment) => `${path.relative(root, file)}: ${segment}`)
  )

if (leaks.length > 0) {
  console.error(`pro: source leaked into out/\n${leaks.join("\n")}`)
  process.exit(1)
}

console.log(`pro: no source in out/ (${needles.size} markers checked)`)

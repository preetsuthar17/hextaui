const coverWidth = 960
const coverHeight = 600

function getCoverHref(path: string) {
  return `/covers${path}.webp`
}

export { coverHeight, coverWidth, getCoverHref }

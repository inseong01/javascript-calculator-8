export function splitByStandardSplitor(string) {
  return string.split(/,|:/).map((str) => str.trim())
}

export function splitByCustomSplitor(custom, string) {
  return string.split(custom).map((str) => str.trim())
}
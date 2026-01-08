export class Splitor {
  #input

  constructor(input) {
    this.#input = input
  }

  getSplitor() {
    const matched = this.#input.match(/^\/\/(.+)\\n/)
    if (!matched) return ',:'
    return matched[1]
  }

  #splitCustomString() {
    if (this.getSplitor() === ',:') return this.#input
    return this.#input.replace(/^\/\/(.+)\\n/, '')
  }

  getNumbers() {
    const splitor = this.getSplitor()
    const formatString = this.#splitCustomString()
    return formatString
      .split(new RegExp(`[${splitor}]`))
      .map((str) => Number(str.trim()))
  }
}
import { Validator } from "../util/Validator.js"

export class Splitor {
  #input

  #splitor

  constructor(input) {
    this.#input = input
    this.#splitor = this.#setSplitor(input)
  }

  #setSplitor() {
    const splitor = this.getSplitor()
    this.#validate(splitor)
    return splitor
  }

  getSplitor() {
    const matched = this.#input.match(/^\/\/(.+)\\n/)
    if (!matched) return ',:'
    return matched[1]
  }

  #validate(splitor) {
    if (splitor === ',:') {
      Validator.validateStandardSplitString(this.#input)
      return
    }
    Validator.validateCustomSplitor(splitor)

    const formatString = this.#splitCustomString()
    Validator.validateCustomSplitString(splitor, formatString)
  }

  #splitCustomString() {
    if (this.#splitor === ',:') return this.#input
    return this.#input.replace(/^\/\/(.+)\\n/, '')
  }

  getNumbers() {
    const formatString = this.#splitCustomString()
    console.log('formatString: ', formatString)
    return formatString
      .split(new RegExp(`[${this.#splitor}]`))
      .map((str) => Number(str.trim()))
  }
}
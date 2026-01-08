import { splitByCustomSplitor, splitByStandardSplitor } from "./StringSplitor.js"

export class Validator {
  static validateStandardSplitString(string) {
    if (!string) {
      throw new Error("[ERROR] 계산할 문자를 입력해주세요.")
    }

    const splitedString = splitByStandardSplitor(string)

    const hasNaN = splitedString.some((num) => isNaN(num))
    if (hasNaN) {
      throw new Error("[ERROR] 숫자로 입력해주세요.")
    }

    const hasNotInt = splitedString.some((str) => /[^-+]\D/.test(str))
    if (hasNotInt) {
      throw new Error("[ERROR] 정수로 입력해주세요.")
    }
  }

  static validateCustomSplitor(custom) {
    if (!custom) {
      throw new Error("[ERROR] 커스텀 문자를 입력해주세요.")
    }

    if (/\d/.test(custom)) {
      throw new Error("[ERROR] 숫자 이외 문자로 입력해주세요.")
    }

    if (/\-|\+/.test(custom)) {
      throw new Error("[ERROR] -, + 부호 이외 문자로 입력해주세요.")
    }
  }

  static validateCustomSplitString(custom, string) {
    if (!string) {
      throw new Error("[ERROR] 계산할 문자를 입력해주세요.")
    }

    const splitedString = splitByCustomSplitor(custom, string)

    const hasNaN = splitedString.some((num) => isNaN(num))
    if (hasNaN) {
      throw new Error("[ERROR] 숫자로 입력해주세요.")
    }

    const hasNotInt = splitedString.some((str) => /[^-+]\D/.test(str))
    if (hasNotInt) {
      throw new Error("[ERROR] 정수로 입력해주세요.")
    }
  }
}
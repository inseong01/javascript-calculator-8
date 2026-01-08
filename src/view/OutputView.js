import { Console } from "@woowacourse/mission-utils";

export class OutputView {
  print(prompt) {
    return Console.print(prompt)
  }

  printCalculateResult(result) {
    this.print(`결과 : ${result}`)
  }
}
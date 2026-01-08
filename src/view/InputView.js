import { Console } from "@woowacourse/mission-utils";

export class InputView {
  async getInput(prompt) {
    return await Console.readLineAsync(prompt)
  }

  async getUserCalculateInput() {
    return await this.getInput('더하실 숫자를 입력해주세요.\n')
  }
}
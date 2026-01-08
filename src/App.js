import { Calculator } from "./model/Calculator.js";
import { Splitor } from "./model/Splitor.js";
import { InputView } from "./view/InputView.js";
import { OutputView } from "./view/OutputView.js";

class App {
  constructor() {
    this.input = new InputView()
    this.output = new OutputView()
  }

  async run() {
    const input = await this.input.getUserCalculateInput()

    const splitorModel = new Splitor(input)

    const numbers = splitorModel.getNumbers()

    const calculator = new Calculator(numbers)

    this.output.printCalculateResult(calculator.sum())
  }
}

export default App;

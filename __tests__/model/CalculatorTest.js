import { Calculator } from "../../src/model/Calculator"

describe('Calculator 모델 테스트', () => {
  const calculator = new Calculator([1, -2, 3, 5])

  test('더하기는 합을 반환한다.', () => {
    expect(calculator.sum()).toBe(7)
  })
})
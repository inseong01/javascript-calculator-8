export class Calculator {
  #numbers

  constructor(numbers) {
    this.#numbers = numbers
  }

  sum() {
    return this.#numbers.reduce((acc, n) => acc + n)
  }
}
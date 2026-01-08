import { Splitor } from "../../src/model/Splitor"


describe('Splitor 모델 테스트', () => {
  test.only('커스텀 문자를 반환한다.', () => {
    const splitor = new Splitor('//~\\n1~2~3')
    expect(splitor.getSplitor()).toBe('~')
  })

  test('커스텀 문자가 없으면 기본 구분자 문자를 반환한다.', () => {
    const splitor = new Splitor('//\\n1~2~3')
    expect(splitor.getSplitor()).toBe(',:')
  })

  test('기본 구분자로 구성되어 있으면 기본 구분자 문자를 반환한다.', () => {
    const splitor = new Splitor('1,2:3')
    expect(splitor.getSplitor()).toBe(',:')
  })

  describe('getNumbers', () => {
    test('기본 구분자, 숫자 배열을 반환한다.', () => {
      const splitor = new Splitor('1,-2:3')
      expect(splitor.getNumbers()).toEqual([1, -2, 3])
    })

    test('커스텀 구분자, 숫자 배열을 반환한다.', () => {
      const splitor = new Splitor('//~\\n1~2~-3')
      expect(splitor.getNumbers()).toEqual([1, 2, -3])
    })
  })
})
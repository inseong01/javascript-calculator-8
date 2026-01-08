import { splitByCustomSplitor, splitByStandardSplitor } from "../../src/util/StringSplitor"

describe('StringSplitor 유틸리티 테스트', () => {
  test('기본 분리자로 추출한다.', () => {
    const input = '1,2:3'
    expect(splitByStandardSplitor(input)).toEqual(['1', '2', '3'])
  })

  test('커스텀 분리자로 추출한다.', () => {
    const input = '1~2~3'
    const custom = '~'
    expect(splitByCustomSplitor(custom, input)).toEqual(['1', '2', '3'])
  })
})
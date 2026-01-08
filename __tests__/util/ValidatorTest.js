import { Validator } from "../../src/util/Validator"


describe('Validator 테스트', () => {
  describe('validateStandardSplitString', () => {
    test('빈 칸을 입력하면 오류를 발생시킨다.', () => {
      function errorBox() {
        Validator.validateStandardSplitString('')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('기본 구분자로 구성하지 않으면 NaN 오류를 발생시킨다.', () => {
      function errorBox() {
        Validator.validateStandardSplitString('1;23_3')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('정수를 입력하지 않으면 오류를 발생시킨다.', () => {
      function errorBox() {
        Validator.validateStandardSplitString('1.2,33:0x2')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('형식대로 입력하면 오류가 발생하지 않는다.', () => {
      function errorBox() {
        Validator.validateStandardSplitString('-1,2:+3')
      }
      expect(errorBox).not.toThrow('[ERROR]')
    })
  })

  describe.only('validateCustomSplitor', () => {
    test('빈 칸을 입력하면 오류를 발생시킨다.', () => {
      const custom = ''
      function errorBox() {
        Validator.validateCustomSplitor(custom)
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('커스텀 구분자를 숫자로 입력하면 오류를 발생시킨다.', () => {
      const custom = '12'
      function errorBox() {
        Validator.validateCustomSplitor(custom)
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('커스텀 문자를 + 부호로 입력하면 오류를 발생시킨다.', () => {
      const custom = '+'
      function errorBox() {
        Validator.validateCustomSplitor(custom)
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('커스텀 문자를 - 부호로 입력하면 오류를 발생시킨다.', () => {
      const custom = '-'
      function errorBox() {
        Validator.validateCustomSplitor(custom)
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('형식대로 입력하면 오류가 발생하지 않는다.', () => {
      const custom = '@'
      function errorBox() {
        Validator.validateCustomSplitor(custom)
      }
      expect(errorBox).not.toThrow('[ERROR]')
    })
  })

  describe('validateCustomSplitString', () => {
    const custom = '~'

    test('빈 칸을 입력하면 오류를 발생시킨다.', () => {
      function errorBox() {
        Validator.validateCustomSplitString(custom, '')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('커스텀 구분자로 구성하지 않으면 NaN 오류를 발생시킨다.', () => {
      function errorBox() {
        Validator.validateCustomSplitString(custom, '1;23_3')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('정수를 입력하지 않으면 오류를 발생시킨다.', () => {
      function errorBox() {
        Validator.validateCustomSplitString(custom, '1.2~33~0x2')
      }
      expect(errorBox).toThrow('[ERROR]')
    })

    test('형식대로 입력하면 오류가 발생하지 않는다.', () => {
      function errorBox() {
        Validator.validateCustomSplitString(custom, '-1~2~+3')
      }
      expect(errorBox).not.toThrow('[ERROR]')
    })
  })
})
jest.mock('./processDOMChord.js', () => jest.fn())
jest.mock('./sound.js', () => ({
  preload: jest.fn(() => [])
}))

const processDOMChord = require('./processDOMChord.js')

describe('index Suite', () => {
  let keypress
  let keyClick
  let resetClick
  let toggleClass
  let keyElement
  let attr

  beforeEach(() => {
    keypress = undefined
    keyClick = undefined
    resetClick = undefined
    toggleClass = jest.fn()
    attr = jest.fn(() => '4')
    keyElement = {}
    global.$ = jest.fn(selector => {
      if (selector === keyElement) {
        return { attr, toggleClass }
      }

      return {
        click: handler => {
          if (selector === '.key') {
            keyClick = handler
          } else if (selector === '.reset') {
            resetClick = handler
          }
        },
        keypress: handler => {
          if (selector === 'html') {
            keypress = handler
          }
        },
        toggleClass
      }
    })
    jest.clearAllMocks()
    jest.isolateModules(() => {
      require('./index.js')
    })
  })

  describe('Computer keyboard input Suite', () => {
    test.each([
      ['A', 97, 65, 0],
      ['W', 119, 87, 1],
      ['S', 115, 83, 2],
      ['E', 101, 69, 3],
      ['D', 100, 68, 4],
      ['F', 102, 70, 5],
      ['T', 116, 84, 6],
      ['G', 103, 71, 7],
      ['Y', 121, 89, 8],
      ['H', 104, 72, 9],
      ['U', 117, 85, 10],
      ['J', 106, 74, 11]
    ])('maps lowercase and uppercase %s to the same note', (_, lowercase, uppercase, noteId) => {
      keypress({ which: lowercase })
      keypress({ which: uppercase })

      expect(toggleClass).toHaveBeenCalledTimes(2)
      expect(processDOMChord).toHaveBeenNthCalledWith(1, noteId, [], [])
      expect(processDOMChord).toHaveBeenNthCalledWith(2, noteId, [], [])
    })

    test('ignores keyboard input without a piano mapping', () => {
      keypress({ which: 32 })

      expect(toggleClass).not.toHaveBeenCalled()
      expect(processDOMChord).not.toHaveBeenCalled()
    })
  })

  describe('Mouse and reset input Suite', () => {
    test('normalizes a mouse key ID and resets the selected key', () => {
      processDOMChord.mockImplementation((noteId, userChordIds) => {
        if (noteId !== undefined) {
          userChordIds.push(noteId)
        }
      })

      keyClick.call(keyElement)
      resetClick()

      expect(attr).toHaveBeenCalledWith('id')
      expect(processDOMChord).toHaveBeenNthCalledWith(1, '4', ['4'], [])
      expect(processDOMChord).toHaveBeenNthCalledWith(2, undefined, [])
      expect(toggleClass).toHaveBeenCalledWith('pressed')
    })
  })
})

const getNoteId = require('./getNoteId')

describe('getNoteId Suite', () => {
  test('returns undefined when the note is not found', () => {
    expect(getNoteId('T')).toBeUndefined()
  })

  test.each([
    ['C', '0'],
    ['E', '4'],
    ['B', '11'],
    ['C#', '1'],
    ['A#', '10']
  ])('returns the string ID for %s', (note, noteId) => {
    expect(getNoteId(note)).toEqual(noteId)
  })
})

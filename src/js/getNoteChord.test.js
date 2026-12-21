const getNoteChord = require('./getNoteChord')

describe('getNoteChord Suite', () => {
  test.each([
    [[], []],
    [[12], [undefined]],
    [[4], ['E']],
    [[0, 11], ['C', 'B']],
    [[0, 4, 7], ['C', 'E', 'G']],
    [[1, 6, 10], ['C#', 'F#', 'A#']],
    [[0, 0, 4], ['C', 'C', 'E']]
  ])('maps note IDs %j to note names %j', (noteIds, expectedChord) => {
    expect(getNoteChord(noteIds)).toEqual(expectedChord)
  })
})

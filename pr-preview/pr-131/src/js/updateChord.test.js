require('es6-shim')
const updateChord = require('./updateChord')

describe('updateChord Suite', () => {
  describe('Empty and single-note input Suite', () => {
    test('returns an empty string for an empty chord', () => {
      expect(updateChord([]))
        .toEqual('')
    })


    test('returns the note for a single-note chord', () => {
      expect(updateChord(['C']))
        .toEqual('C')
    })
  })

  describe('Interval recognition Suite', () => {
    test.each([
      [['C', 'C#'], 'Minor 2nd'],
      [['C', 'D'], 'Major 2nd'],
      [['C', 'D#'], 'Minor 3rd']
    ])('returns the interval name for %j', (chord, expected) => {
      expect(updateChord(chord)).toEqual(expected)
    })
  })

  describe('Chord recognition Suite', () => {
    test.each([
      [['C', 'E', 'G', 'B'], 'C Major 7'],
      [['C', 'D#', 'G', 'A#'], 'C Minor 7']
    ])('returns the supported chord name for %j', (chord, expected) => {
      expect(updateChord(chord)).toEqual(expected)
    })
  })

  describe('Inversion recognition Suite', () => {
    test.each([
      [['C', 'F', 'A'], 'F 2nd Inversion'],
      [['C', 'E', 'F', 'A'], 'F 2nd Inversion'],
      [['C', 'D#', 'F', 'A'], 'F Dominant 7 2nd Inversion'],
      [['C', 'G', 'B'], 'C Omit 3']
    ])('returns the inversion or omission name for %j', (chord, expected) => {
      expect(updateChord(chord)).toEqual(expected)
    })

    test.each([
      [['F', 'A', 'C', 'D#'], 'F Dominant 7'],
      [['A', 'C', 'D#', 'F'], 'F Dominant 7 1st Inversion'],
      [['C', 'D#', 'F', 'A'], 'F Dominant 7 2nd Inversion'],
      [['D#', 'F', 'A', 'C'], 'F Dominant 7 3rd Inversion']
    ])('identifies the dominant seventh pipeline input %j', (chord, expected) => {
      expect(updateChord(chord)).toEqual(expected)
    })
  })

  describe('Unsupported input Suite', () => {
    test.each([
      [['C', 'A', 'D']],
      [['C', 'F', 'G', 'B']],
      [['C', 'F', 'G', 'B', 'D']],
      [['C', 'F', 'G', 'B', 'F', 'G', 'B']]
    ])('returns an empty string for unsupported chord %j', chord => {
      expect(updateChord(chord)).toEqual('')
    })
  })
})
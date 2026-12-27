const getChord = require('./getChord')

describe('getChord Suite', () => {
    describe('Empty and single-note input Suite', () => {
        test('returns an empty string when no notes are selected', () => {
            expect(getChord([], [])).toEqual('')
        })

        test('returns the selected note when no intervals are present', () => {
            expect(getChord(['C'], [])).toEqual('C')
        })
    })

    describe('Unsupported chord Suite', () => {
        test('returns an empty string when the interval combination is unsupported', () => {
            const consoleWarn = jest.spyOn(console, 'warn').mockImplementation(() => {})

            try {
                expect(getChord(['C', 'C#', 'D'], [2, 2])).toEqual('')
                expect(consoleWarn).toHaveBeenCalledWith('no chord defined')
            } finally {
                consoleWarn.mockRestore()
            }
        })
    })

    describe('Supported chord recognition Suite', () => {
        test.each([
            [['C', 'E', 'G'], [5, 4], 'C Major'],
            [['C', 'Eb', 'G'], [4, 5], 'C Minor'],
            [['E', 'G', 'C'], [4, 6], 'C 1st Inversion'],
            [['G', 'C', 'E'], [6, 5], 'C 2nd Inversion'],
            [['C', 'E', 'G', 'B'], [5, 4, 5], 'C Major 7'],
            [['F', 'A', 'C', 'D#'], [5, 4, 4], 'F Dominant 7'],
            [['A', 'C', 'D#', 'F'], [4, 4, 3], 'F Dominant 7 1st Inversion'],
            [['C', 'D#', 'F', 'A'], [4, 3, 5], 'F Dominant 7 2nd Inversion'],
            [['D#', 'F', 'A', 'C'], [3, 5, 4], 'F Dominant 7 3rd Inversion']
        ])('identifies chord %j as %s', (chord, intervals, expected) => {
            expect(getChord(chord, intervals)).toEqual(expected)
        })
    })
})

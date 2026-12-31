const getUserIntervals = require('./getUserIntervals')

describe('getUserIntervals Suite', () => {
    test.each([
        [[], []],
        [['C'], []],
        [['D', 'E'], [3]],
        [['E', 'G#', 'B'], [5, 4]],
        [['F#', 'A', 'C#', 'E'], [4, 5, 4]],
        [['D#', 'F', 'A', 'C'], [3, 5, 4]]
    ])('returns intervals for chord %j', (chord, intervals) => {
        expect(getUserIntervals(chord)).toEqual(intervals)
    })
})
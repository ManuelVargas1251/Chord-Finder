const getInterval = require('./getInterval')

describe('getInterval Suite', () => {
    describe('Valid note IDs Suite', () => {
        test.each([
            [5, 5, 1],
            [5, 6, 2],
            [5, 9, 5],
            [9, 5, 5]
        ])('returns interval for notes %i and %i', (firstNote, secondNote, interval) => {
            expect(getInterval(firstNote, secondNote)).toEqual(interval)
        })
    })
})

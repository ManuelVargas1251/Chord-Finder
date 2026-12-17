const getInterval = require('./getInterval')
const getNoteId = require('./getNoteId')

//return array of intervals found in chord
function getUserIntervals(userChord) {
	//console.log("userChord Length: " + userChord.length)
	let index = 0,
		intervals = [],
		num_of_intervals = userChord.length - 1

	// Calculate intervals between consecutive notes in the user chord
	while (num_of_intervals > 0) {
		const firstNoteId = Number(getNoteId(userChord[index]))
		let secondNoteId = Number(getNoteId(userChord[index + 1]))

		if (secondNoteId < firstNoteId) {
			secondNoteId += _notes.length
		}

		intervals.push(
			getInterval(
				firstNoteId,
				secondNoteId
			)
		)
		num_of_intervals--
		index++
	}
	return intervals
}

module.exports = getUserIntervals

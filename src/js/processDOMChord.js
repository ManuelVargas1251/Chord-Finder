const sound = require('./sound.js')
const getNoteChord = require('./getNoteChord.js')
const updateChord = require('./updateChord.js')

function processDOMChord(newNoteId, userChordIds, notes) {
    const noteId = Number(newNoteId)

    if ((noteId >= 0 && noteId < _notes.length) && userChordIds) {
        // define bool for testing duplicate note entries
        // when key is clicked, save note in newNote
        let isDuplicate = false

        // if newNote is in the array, remove note
        userChordIds.forEach((element, index) => {
            if (noteId === element) {
                isDuplicate = true
                userChordIds.splice(index, 1)
            }
        })

        // push to array if no duplicate found
        if (isDuplicate === false) {
            // play the audio
            sound.playNote(noteId, notes)

            //push the note into the array
            userChordIds.push(noteId)

            // sort and update array
            // explicit sort bc default implementation does not sort double digits correctly
            userChordIds.sort((a, b) => { return a - b })
        }

        //convert note ids to note names
        const userChord = getNoteChord(userChordIds)
        // console.log('userChord: ' + userChord)

        // run the chord update
        $('.chord').text(updateChord(userChord))

    } else {
        // reset chord name
        $('.chord').text(updateChord([]))
    }
}

module.exports = processDOMChord
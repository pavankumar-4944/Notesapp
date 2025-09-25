export const FindNotesInImportant = (important, id) => {
    return important.some(note => note.id === id);
}
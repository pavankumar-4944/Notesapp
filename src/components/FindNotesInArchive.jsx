export const FindNotesInArchive = (archive, id) => {
    return archive.some(note => note.id === id);
}
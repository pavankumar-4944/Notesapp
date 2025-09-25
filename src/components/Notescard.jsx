import { useNotes } from "./NotesContext";
import { FindNotesInArchive } from "./FindNotesInArchive";
import {FindNotesInImportant} from "./FindNotesInImportant";
const Notescard = ({ id, title, text, isPinned }) => {

    const { notesDispatch, archive,important } = useNotes();

    const isNotesInArchive = FindNotesInArchive(archive, id)
    const isNotesInImportant = FindNotesInImportant(important, id)

    const onPinClick = (id) => {
        !isPinned ? notesDispatch(
            {
                type: 'PIN',
                payload: { id }
            }) : notesDispatch({
                type: 'UNPIN',
                payload: { id }
            })
    }

    const onArchiveClick = (id) => {
        !isNotesInArchive ? notesDispatch({
            type: 'ADD_TO_ARCHIVE',
            payload: { id }
        }) : notesDispatch({
            type: 'REMOVE_FROM_ARCHIVE',
            payload: { id }
        })
    }
    const onDeleteClick = (id) => {
    notesDispatch({
      type: "ADD_TO_BIN",
      payload: { id },
    });
    };
    const onImportantClick = (id) => {
    !isNotesInImportant
      ? notesDispatch({ type: "ADD_TO_IMPORTANT", payload: { id } })
      : notesDispatch({ type: "REMOVE_FROM_IMPORTANT", payload: { id } });
     };



    return (
        <div className="w-56 border border-neutral-800 p-2 rounded-md w-[300px] " key={id}>
            <div className="flex justify-between border-b-2">
                <p>{title}</p>
                {
                    !isNotesInArchive ? <button className="cursor-pointer" onClick={() => onPinClick(id)}>
                        <span className={isPinned ? 'material-icons' : 'material-icons-outlined'}>
                            push_pin
                        </span>
                    </button> : <></>
                }

            </div>
            <div className="flex flex-col">
                <p>{text}</p>
                <div className="ml-auto right-0 bottom-0">
                    <button className="cursor-pointer" onClick={() => onImportantClick(id)}>
                        <span class={isNotesInImportant ? 'material-icons' : 'material-icons-outlined'}>
                            star_outline
                        </span>
                    </button>
                    <button className="cursor-pointer" onClick={() => onArchiveClick(id)}>
                        <span class={isNotesInArchive ? 'material-icons' : 'material-icons-outlined'}>
                            archive
                        </span>
                    </button>
                    <button className="cursor-pointer" onClick={() => onDeleteClick(id)}>
                        <span class="material-icons-outlined">
                            delete_outline
                        </span>
                    </button>
                </div>
            </div>
        </div>
    )
}
export default Notescard;
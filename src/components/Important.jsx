import { Fragment } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useNotes } from "./NotesContext";
import Notescard from "./Notescard";

const Important = () => {
  const { important } = useNotes();

  return (         
    <Fragment>
      <Navbar />
      <main className="flex gap-3">
        <Sidebar />
        <div className="flex flex-wrap h-25 gap-6 mt-7">
          {
          important?.length > 0 ?(important.map(({ id, title, text, isPinned }) => (
              <Notescard key={id} id={id} title={title} text={text} isPinned={isPinned} />
            ))
        ):(
            <p className="ml-10">No important notes</p>)
          }
        </div>
      </main>
    </Fragment>
  );
};
  
export default Important;
// <p className="ml-5">No important notes</p>

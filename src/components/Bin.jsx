import { Fragment } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useNotes } from "./NotesContext";
import Notescard from "./Notescard";

const Bin = () => {
  const { bin, notesDispatch } = useNotes();

  return (
    <Fragment>
      <Navbar />
      <main className="flex gap-3">
        <Sidebar />
        <div className="flex flex-wrap gap-6 w-screen mt-7">
          {bin?.length > 0 ? (
            bin.map(({ id, title, text, isPinned }) => (
              <div key={id} className="relative">
                <Notescard id={id} title={title} text={text} isPinned={isPinned} />
                <div className="flex gap-2 mt-2">
                  <button
                    className="bg-transparent hover:bg-indigo-800 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded"
                    onClick={() =>
                      notesDispatch({ type: "RESTORE_FROM_BIN", payload: { id } })
                    }
                  >
                    {/* //bg-green-500 */}
                    Restore
                  </button>
                  <button
                    className="bg-transparent hover:bg-indigo-800 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded"
                    onClick={() =>
                      notesDispatch({ type: "DELETE_FOREVER", payload: { id } })
                    }
                  >
                    Delete Forever
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="ml-10">Bin is empty</p>
          )}
        </div>
      </main>
    </Fragment>
  );
};

export default Bin;
import { useReducer } from "react";
import Navbar  from "./Navbar";
import Sidebar from "./Sidebar";
import Notesreducer from "./Notesreducer";
import Notescard from "./Notescard";
import {useNotes} from "./NotesContext"
 const Home=()=>{

    const {title, text, notes,archive, notesDispatch}=useNotes();
    // const initialState={
    //     title:"",
    //     text:"",
    //     notes:[],
        
    // }
    // const [{title,text,notes},notesDispatch]= useReducer(Notesreducer,initialState);
    const onTitlechange=(e)=>{
        notesDispatch({
         type:"TITLE",
         payload:e.target.value,
        })
    }
    const onTextchange=(e)=>{
        notesDispatch({
         type:"TEXT",
         payload:e.target.value,
        })
    }
    const onAddbutton=(e)=>{
        notesDispatch({
            type:"ADD_NOTE"
        })
        notesDispatch({
            type:"CLEAR_INPUT"
        })
    }
    
    // console.log(notes);
    const pinnedNotes = notes?.length > 0 && notes.filter(({ isPinned }) => isPinned);
    const otherNotes = notes?.length > 0 && notes.filter(({ isPinned }) => !isPinned);
    console.log(archive)
    return (
      <>
      <Navbar/>
      <main className="flex gap-3">
        <Sidebar/>
        
            <div className="flex flex-col w-screen mt-7 ">
                <div className="flex flex-col w-[450px] border-red-400 relative self-center">
                <input value={title} onChange={onTitlechange} className="border border-neutral-800 rounded-t-md focus:outline-none border-b-1 p-1" placeholder="Enter title"/>

                 <textarea value={text} onChange={onTextchange} className="h-[100px] border border border-neutral-800 rounded-b-md focus:outline-none border-t-0 p-1" placeholder="Enter text"/>
              
                    <button disabled={title.length === 0} onClick={onAddbutton} className="cursor-pointer w-7 h-7 absolute bottom-0 right-0 border bg-indigo-800 text-slate-50 rounded-full">
                        <span class="material-icons">
                                add
                            </span>
                    </button>
                  
                </div>
            <div className="mt-14 ml-10 flex flex-col gap-5">
            {
                pinnedNotes?.length>0&& (
                    <div>
                    <h3 className="mt-14">Pinned Notes</h3>
                    <div className=" flex flex-wrap gap-6">
                
                {
                    pinnedNotes?.length>0 && pinnedNotes.map(({id,title,text,isPinned})=>{
                        return (
                       <Notescard key={id} id={id} title={title} text={text} isPinned={isPinned}/>
                        ) 
                    })
                }
               
             </div>
              </div>
                )
            }
            <div>
             {
                    pinnedNotes?.length>0 && <h3>Other Notes</h3>
                }
              <div className="flex flex-wrap gap-6">
               
                {
                    otherNotes?.length>0 && otherNotes.map(({id,title,text,isPinned})=>{
                        return (
                       <Notescard key={id} id={id} title={title} text={text} isPinned={isPinned}/>
                        ) 
                    })
                }
             </div>
        </div>
        </div>
        </div>
        
      </main>
      </>
    )
}
export default Home;
 // <div className="w-56 border border-neutral-800 p-2 rounded-sm" key={id}>
                        //     <div className="flex justify-between">
                        //         <p>{title}</p>
                        //         <button>
                        //              <img src="pin.png" alt="archive"/>
                        //         </button>
                        //     </div>
                        //     <div className="flex flex-col">
                        //         <p>{text}</p>
                        //         <div className="ml-auto">
                        //         <button>
                        //              <img src="archive.png" alt="archive"/>
                        //         </button>
                        //         <button>
                        //              <img src="delete.png" alt="delete"/>
                        //         </button>
                        //     </div>
                        //     </div>
                        // </div>
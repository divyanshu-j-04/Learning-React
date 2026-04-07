import { useState } from "react";
import { Trash2 } from "lucide-react";

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();

    const newTask = [...task]
    newTask.push({title, details})
    setTask(newTask)

    setTitle('')
    setDetails('')
  };

  const deleteNote = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx, 1)
    setTask(copyTask)    
  }

  return (
    <div className="min-h-screen bg-black text-white lg:flex">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex lg:w-1/2 flex-col items-start gap-5 p-10"
      >
        <h1 className="text-3xl text-center font-bold">Add Notes</h1>
        <input
          type="text"
          placeholder="Enter Heading"
          className="px-5 py-2 border-2 text-lg rounded w-full outline-none font-bold"
          value={title}
          onChange={(e) => {setTitle(e.target.value)}}
        />
        <textarea
          type="text"
          placeholder="Enter Details"
          className="px-5 py-2 h-25 border-2 rounded w-full outline-none font-medium"
          value={details}
          onChange={(e) => {setDetails(e.target.value)}}
        />
        <button
         className="bg-white active:scale-95 text-black px-5 py-2 rounded w-full outline-none font-medium">
          Add Notes
        </button>
      </form>
      <div className="p-10 lg:w-1/2 gap-5 border-l-2">
        <h1 className="text-3xl text-center font-bold">Your Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start mt-5 h-[96%] gap-10 overflow-auto noScroller">
          {task.map(function(elem,idx){
            return <div key={idx} className="relative h-52 w-40 rounded-xl text-black py-9 px-6 wrap-break-word bg-cover bg-[url('./assets/notes.jpg')]">
              <h3 className="text-xl font-bold leading-tight">{elem.title}</h3>
              <p className="mt-4 leading-tight font-medium text-gray-800">{elem.details}</p>
              <button 
               className="absolute left-3.25 bottom-0.5 bg-red-600 w-[90%] py-1 active:scale-95 cursor-pointer flex items-center justify-center rounded-2xl"
               onClick={() => {deleteNote(idx)}}
              >
                <Trash2 size={22} strokeWidth={3} color="white" />
              </button>
            </div>
          })}
        </div>
      </div>
    </div>
  );
};

export default App;

import axios from "axios"
import { useEffect, useState } from "react";

const App = () => {

  // useEffect -> runs data in side stack

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(3)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=14`)
  
    setUserData(response.data)
  }

  useEffect(function(){
    getData()
  }, [index])

  let printUserData = <h2 className="text-lg text-gray-300 ml-5">Loading...</h2>
  if (userData.length > 0) {
    printUserData = userData.map(function(elem, idx){
      return <div key={idx}>
        <a href={elem.url} target="_blank">
        <div className="h-40 w-44 rounded-xl overflow-hidden">
        <img className="h-full w-full object-cover" src={elem.download_url} alt="image not found" />
      </div>
      </a>
      <h2 className="text-center font-bold text-lg">{elem.author}</h2>
      </div>
    })
  }

  return (
    <div className="bg-black h-screen text-white p-4 overflow-auto">
      <button onClick={getData} className="bg-green-600 text-white capitalize px-5 py-2 rounded mb-3 ml-5 active:scale-95">
        get data
      </button>
      <div className="flex flex-wrap justify-between p-4">
        {printUserData}
      </div>

      <div className="flex justify-center items-center mt-15 gap-5">
        <button
        style={{opacity: index==0 ? 0.5 : 1}}
        onClick={() => {
          if(index > 0) {
            setUserData([])
            setIndex(index - 1)
          }
        }}
         className="bg-amber-400 text-black rounded px-4 py-2 cursor-pointer active:scale-95 font-semibold">
          Prev
        </button>
        <h4 className="font-semibold text-xl">Page {index+1}</h4>
        <button
        onClick={() => {
          setUserData([])
          setIndex(index + 1)
        }}
         className="bg-amber-400 text-black rounded px-4 py-2 cursor-pointer active:scale-95 font-semibold">
          Next
        </button>
      </div>
    </div>
  );
};

export default App;

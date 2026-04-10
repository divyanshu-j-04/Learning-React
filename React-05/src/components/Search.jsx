import axios from "axios"
import City from "./City"
import DT from "./DT"
import Weather from "./Weather"
import Temperature from "./Temperature"
import Extras from "./Extras"

const Search = (props) => {

    const searchSubmit = async (e) => {
        e.preventDefault()
        props.setShowMessage(<img className='h-[30vh] w-[30vh] mt-10 absolute top-1/2 left-1/2 -translate-1/2' src="https://upload.wikimedia.org/wikipedia/commons/c/c7/Loading_2.gif?_=20170503175831" alt="image not found" />)
        try {
        const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${props.city}&appid=${props.apiKey}&units=metric`)
        let city = props.city
        props.setShowMessage(function(){
            return <>
                <City showCity={city} />
                <DT />
                <Weather weather={response.data} />
                <Temperature weather={response.data} />
                <Extras weather={response.data} />
            </>
        })
      } catch(error) {
        props.setShowMessage(<h2 className='text-4xl text-red-600 text-center font-semibold mt-10 uppercase'>Unable to load Data</h2>)
      }
        props.setCity('')
    }

  return (
    <div className='flex items-center justify-center'>
        <form onSubmit={(e) => { searchSubmit(e) }} className='w-[55%] flex justify-between items-center mt-6'>
            <input type="text" value={props.city} onChange={ (e) => {props.setCity(e.target.value)} }
             placeholder='Enter a city' className='w-[45vw] h-8 border-2 font-semibold border-gray-600 rounded-xl px-4 py-4' />
            <button className='text-white bg-blue-800 px-4 py-1.5 font-semibold rounded-2xl active:scale-95'>Search</button>
        </form>
    </div>
  )
}

export default Search
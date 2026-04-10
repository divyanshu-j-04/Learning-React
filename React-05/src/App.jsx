import { useState } from "react"
import Navbar from "./components/Navbar"
import Search from "./components/Search"

const App = () => {

  const [city, setCity] = useState('')
  const [showMessage, setShowMessage] = useState(<h2 className='text-4xl text-gray-800 text-center font-semibold mt-10'>Search for a city...</h2>)
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY

  return (
    <div className="w-full h-screen flex items-center justify-center">
      <div className="w-[95vw] h-[95vh] border-3 border-blue-800 rounded-xl">
        <Navbar />
        <Search showMessage={showMessage} setShowMessage={setShowMessage} city={city} setCity={setCity} apiKey={apiKey} />
        
        {showMessage}
      
      </div>
    </div>
  )
}

export default App
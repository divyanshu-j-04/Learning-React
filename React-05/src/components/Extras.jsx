
const Extras = (props) => {
  return (
    <div className='flex justify-center gap-10'>
        <div className='bg-sky-500 text-white font-semibold py-2 px-3 rounded-lg'>
          <h4>Humidity : {props.weather.main.humidity}%</h4>
        </div>
        <div className='bg-sky-500 text-white font-semibold py-2 px-3 rounded-lg'>
          <h4>Wind : {props.weather.wind.speed} km/h</h4>
        </div>
    </div>
  )
}

export default Extras
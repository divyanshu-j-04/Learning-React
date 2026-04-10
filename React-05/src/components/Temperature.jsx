
const Temperature = (props) => {
  return (
    <div>
        <h2 className='text-blue-800 font-bold text-2xl text-center mb-8'>
          {props.weather.main.temp}
          <span className='font-semibold'><sup>o</sup>C</span>
        </h2>
    </div>
  )
}

export default Temperature
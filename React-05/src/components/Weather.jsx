
const Weather = (props) => {
  return (
    <div className='flex h-42 flex-col items-center justify-around'>
        <img className='h-35 w-35' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-8YSzfBryd8Y2cIR1zB2G1ZpYY5Ykgk0qOA&s" alt="image not found" />
        <h4 className='font-semibold text-lg capitalize'>
          {props.weather.weather[0].description}
        </h4>
    </div>
  )
}

export default Weather
import React from 'react'

const City = (props) => {
  return (
    <div className='mt-5'>
        <h2 className='text-2xl font-bold text-center text-blue-800 capitalize'>
          {props.showCity}
        </h2>
    </div>
  )
}

export default City
import { ArrowRight } from "lucide-react";

const CardContent = (props) => {
  return (
        <div className="h-[90%] w-[30%] shrink-0 relative font-medium">
        <div className="h-full w-full bg-black opacity-40 rounded-4xl absolute top-0 left-0"></div>
        <img
          src={props.img}
          alt="image not found"
          className="h-full w-full object-cover rounded-4xl"
        />
        <div className="absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between">
          <h2 className="bg-white rounded-full h-8 w-8 flex justify-center items-center text-xl font-semibold">
            {props.id + 1}
          </h2>
          <div>
            <p className="text-xl leading-normal mb-10 text-white">
              {props.intro}
            </p>
            <div className="flex justify-between items-center">
              <button style={{backgroundColor: props.color}} className='text-white font-medium px-6 py-2 rounded-full'>
                {props.tag}
              </button>
              <button style={{backgroundColor: props.color}} className="text-white font-medium px-2 py-2 rounded-full">
                <ArrowRight strokeWidth={2} size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
  )
}

export default CardContent
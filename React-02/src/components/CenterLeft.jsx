import { ArrowUpRight } from 'lucide-react';

const CenterLeft = () => {
  return (
    <div className="w-1/3 h-full flex flex-col justify-between">
        <div className='py-6 px-10'>
            <h3 className='text-5xl mb-9 leading-[1.1] font-bold'>Prospective <br /> Customer <br /> Segmentation</h3>
            <p className='text-xl w-[90%] font-medium text-gray-800'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Cupiditate a, veniam cum obcaecati nostrum ad ratione quos debitis adipisci deserunt!</p>
        </div>
        <div className='mb-5 ml-4'>
            <ArrowUpRight size={55} strokeWidth={2} />
        </div>
    </div>
  )
}

export default CenterLeft
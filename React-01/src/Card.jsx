const Card = (props) => {
  return (
    <div className="bg-gray-900 flex flex-col justify-center items-center w-[300px] rounded-xl p-5 text-white font-normal border-2 border-amber-50">
      <img
        src={props.image}
        alt="image not found"
        className="h-[150px] w-[150px] object-cover rounded-full"
      />
      <h1 className="text-3xl mt-1 mb-4 font-bold">{props.username}</h1>
      <p className="text-base mb-4 text-center px-1">{props.bio}</p>
      <button className="py-3 px-5 bg-white text-black rounded-md font-medium">
        View Profile
      </button>
    </div>
  );
};

export default Card;

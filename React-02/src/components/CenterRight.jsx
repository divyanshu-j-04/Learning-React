import CardContent from "./CardContent";

const CenterRight = (props) => {
  return (
    <div className="w-2/3 flex gap-6 pb-10 pt-6 flex-nowrap overflow-x-auto noScroller">
        {props.users.map(function(elem, idx){
            return <CardContent key={idx} img={elem.img} id={idx} tag={elem.tag} color={elem.color} intro={elem.intro} />
        })}
    </div>
  );
};

export default CenterRight;

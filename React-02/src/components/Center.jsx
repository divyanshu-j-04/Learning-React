import CenterLeft from "./CenterLeft"
import CenterRight from "./CenterRight"

const Center = (props) => {
  return (
    <div className="flex justify-between h-[84vh] w-full gap-5 shrink-0">
        <CenterLeft />
        <CenterRight users={props.users} />
    </div>
  )
}

export default Center
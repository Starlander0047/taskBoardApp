import useEditassign from "../../customHooks/useEditassign"
import Assignbox from "./Assignbox"

function Editassign(props) {

    const { names, assigned, getAssigned, handleEdit } = useEditassign(props)
    
    return (
        <div className="container row">
            {names.map((name, ind, arr) => {
                let checked = false
                if(assigned.includes(name)) checked=true
                return <Assignbox key={ind} name={name} getAssigned={getAssigned} checked={checked} />
        })}

            <button onClick={handleEdit} type="submit" className="btn btn-primary my-2">Assign Task</button>
        </div>
    )
}

export default Editassign
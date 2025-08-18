import Assignbox from "./Assignbox"
import { useDispatch } from "react-redux"
import { assignTask } from "../../redux/taskRelated/tasks"
import { useSelector } from "react-redux"

function Editassign(props) {
    
    const dispatch = useDispatch()
    const taskInd = useSelector(state => state.taskInd.value)
    const users = useSelector(state => state.tasks.userList)
    const userID = parseInt(sessionStorage.getItem('authToken'))
    const userInd = users.findIndex(user => user.id === userID)
    const user = users[userInd]
    const task = user.tasks[taskInd]
    const assigned = [...task.assigned]

    const {editModalCloseRef} = props

    const names = ["Asad", "Umar", "Emmanuel", "Nitin", "Piyush", "Shahid"]
    const getAssigned = (box) => {
        if (box.status) assigned.push(box.name) 
        else {
            const ind = assigned.findIndex(name => name === box.name)
            assigned.splice(ind, 1)
        }
    }
    const handleEdit = () => {
        try {
            dispatch(assignTask({names: assigned, taskInd: taskInd}))
        } catch (error) {
            console.log(error)
        } finally{
            editModalCloseRef.current.click()
        }
    }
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
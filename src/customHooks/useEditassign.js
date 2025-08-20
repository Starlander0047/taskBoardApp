import { useDispatch, useSelector } from "react-redux";
import { assignTask } from "../redux/userRelated/user";
import { selectTaskInd, selectUser } from '../redux/selectors/userSelectors';
import teamMembers from "../../teamMember";

export default function useEditassign(props) {
    const { editModalCloseRef } = props
    const dispatch = useDispatch()

    const taskInd = useSelector(selectTaskInd)

    const user = useSelector(selectUser)
    const task = user.tasks[taskInd]
    const assigned = [...task.assigned]


    const names = teamMembers // in a separate folder '../../teamMember.js'

    const getAssigned = (box) => {
        if (box.status) assigned.push(box.name)
        else {
            const ind = assigned.findIndex(name => name === box.name)
            assigned.splice(ind, 1)
        }
    }
    const handleEdit = () => {
        try {
            dispatch(assignTask({ names: assigned, taskInd: taskInd }))
        } catch (error) {
            console.log(error)
        } finally {
            editModalCloseRef.current.click()
        }
    }

    return {
        names, assigned, getAssigned, handleEdit
    }

}
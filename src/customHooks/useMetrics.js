import { useSelector } from "react-redux";
import { selectUser } from '../redux/selectors/userSelectors';
import teamMembers from "../../teamMember";


export default function useMetrics () {
    const user = useSelector(selectUser)

    // Total Tasks
    const totalTasks = user.tasks.length

    // Specific Task Statuses
    const statusCount = {
        todo: 0,
        inProgress: 0,
        done: 0,
        new: 0
    }

    const names = teamMembers
    let assigned = []

    user.tasks.forEach(task => {
        if(task.status === "Todo") statusCount.todo+=1
        else if(task.status === "InProgress") statusCount.inProgress+=1
        else if(task.status === "Done") statusCount.done+=1
        else statusCount.new+=1

        // Who is not assigned a task
        assigned = [...new Set([...assigned, ...task.assigned])]; // I am doing union of arrays

    });
    const notAssigned = names.filter( name => !assigned.includes(name) )

    return {
        totalTasks,
        statusCount,
        notAssigned
    }
}
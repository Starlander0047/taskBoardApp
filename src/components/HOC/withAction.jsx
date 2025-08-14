import Edittask from "../afterLogin/Edittask"
import Editassign from "../afterLogin/Editassign"
import Editstatus from "../afterLogin/Editstatus"


function withAction(taskAction, taskInd, editModalCloseRef)
{
    if(taskAction === "edittask") return <Edittask taskInd={taskInd} editModalCloseRef={editModalCloseRef} />
    else if (taskAction === "editassign") return <Editassign taskInd={taskInd} editModalCloseRef={editModalCloseRef} />  
    else if (taskAction === "editstatus") return <Editstatus taskInd={taskInd} editModalCloseRef={editModalCloseRef} />
}

export default withAction
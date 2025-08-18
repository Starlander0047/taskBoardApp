import Edittask from "../afterLogin/Edittask"
import Editassign from "../afterLogin/Editassign"
import Editstatus from "../afterLogin/Editstatus"


function withAction(taskAction, editModalCloseRef)
{
    if(taskAction === "edittask") return <Edittask editModalCloseRef={editModalCloseRef} />
    else if (taskAction === "editassign") return <Editassign editModalCloseRef={editModalCloseRef} />  
    else if (taskAction === "editstatus") return <Editstatus editModalCloseRef={editModalCloseRef} />
}

export default withAction
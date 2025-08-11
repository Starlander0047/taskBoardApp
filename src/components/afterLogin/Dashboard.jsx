import Addtask from './Addtask'
import Tasks from './Tasks'

function Dashboard() {
  return (
    <div className="dashboard">
        <Addtask/>
        <Tasks/>
    </div>
  )
}

export default Dashboard
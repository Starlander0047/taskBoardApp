import useMetrics from "../../customHooks/useMetrics"

function Metric() {
  const { totalTasks, statusCount, notAssigned } = useMetrics()
  return (
    <div className="container my-5 fw-bold text-center">

      <div className="container">
        <h2>Total Tasks = {totalTasks}</h2>
      </div>

      <div className="container my-4">
        <h4>Todo Tasks = {statusCount.todo}</h4>
        <h4>InProgess Tasks = {statusCount.inProgress}</h4>
        <h4>Done Tasks = {statusCount.done}</h4>
        <h4>New Tasks = {statusCount.new}</h4>
      </div>

      <div className="container">
        <h4>Team Members Not Assigned Any Task: <span style={{color: "red"}} >{notAssigned.join(", ")}</span> </h4>
      </div>

    </div>
  )
}

export default Metric
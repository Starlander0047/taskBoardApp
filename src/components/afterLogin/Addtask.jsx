import { useState } from "react"
import { useDispatch } from "react-redux"
import { addTask } from "../../redux/taskRelated/tasks";

function Addtask() {
  const dispatch = useDispatch();
  const [form, setForm] = useState({ title: "", value: "", status: "*New", assigned: [] })
  const handleInputs = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = () => {
    try {
      dispatch(addTask(form))

    } catch (error) {
      console.log(error)
    } finally {
      setForm({ title: "", value: "", status: "*New", assigned: [] })
    }
  }
  return (
    <div className="container row">
      <h3>Add Task:</h3>
      <div className="container">
        <div className="form-group my-2">
          <label htmlFor="addTaskTitle">Title:</label>
          <input name='title' onChange={handleInputs} value={form.title} type="text" className="form-control" id="addTaskTitle" aria-describedby="titleHelp" placeholder="Enter Title" />
        </div>
        <div className="form-group my-2">
          <label htmlFor="addTaskValue">Task:</label>
          <input name='value' onChange={handleInputs} value={form.value} type="text" className="form-control" id="addTaskValue" aria-describedby="valueHelp" placeholder="Enter Task" />
        </div>
        <button onClick={handleSubmit} type="submit" className="btn btn-primary my-2">Add Task</button>
      </div>
    </div>
  )
}

export default Addtask
import useEditstatus from "../../customHooks/useEditstatus"


function Editstatus(props) {
  
  const { handleEdit } = useEditstatus(props)

  return (
    <div className="container row">
      <div className="form-check col-md-4">
        <input className="form-check-input" type="radio" name="statusRadio" value="Todo" id="Todo" />
        <label className="form-check-label" htmlFor="Todo">
          To-Do
        </label>
      </div>
      <div className="form-check col-md-4">
        <input className="form-check-input" type="radio" name="statusRadio" value="InProgress" id="InProgress" />
        <label className="form-check-label" htmlFor="InProgress">
          In-Progress
        </label>
      </div>
      <div className="form-check col-md-4">
        <input className="form-check-input" type="radio" name="statusRadio" value="Done" id="Done" />
        <label className="form-check-label" htmlFor="Done">
          Done
        </label>
      </div>
      <button onClick={handleEdit} type="submit" className="btn btn-primary my-2">Update Status</button>
    </div>
  )
}

export default Editstatus
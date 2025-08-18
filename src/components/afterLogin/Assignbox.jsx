import { useEffect, useRef, useState } from "react"

function Assignbox(props) {
    const inputRef = useRef(null)
    const [checked, setChecked] = useState(props.checked)

    const handleCheck = (e) => {
        setChecked(e.target.checked)
        props.getAssigned({name: inputRef.current.value, status: inputRef.current.checked})
    }
    useEffect(() => {
        setChecked(props.checked)
    }, [props.checked])

    return (
        <div className="form-check col-md-4 my-2">
            <input onChange={handleCheck} ref={inputRef} className="form-check-input" type="checkbox" value={props.name} checked={checked} />
            <label className="form-check-label">
                {props.name}
            </label>
        </div>
    )
}

export default Assignbox
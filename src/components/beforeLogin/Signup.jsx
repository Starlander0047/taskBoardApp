import { useState } from "react"
import { useDispatch } from "react-redux"
import { addUser } from "../../redux/taskRelated/tasks"

function Signup() {
    const [creds, setCreds] = useState({ userName:"", email: "", pass: "", confPass: "" })
    const dispatch = useDispatch()
    const handleInputs = (e) => setCreds({ ...creds, [e.target.name]: e.target.value })
    const handleSignup = () => {
        try {
            const user =
            {
                id: 0,
                name: creds.userName,
                email: creds.email,
                password: creds.pass,
                tasks: [{taskID:1, title:"task1", status:"todo", value:"my name is asad ali"},{taskID:2, title:"task2", status:"In-Progress", value:"my name is moahammad asad ali"},{taskID:3, title:"task3", status:"todo", value:"my name is asad ali"},{taskID:4, title:"task4", status:"todo", value:"my name is asad ali"}]
            }
            dispatch(addUser(user))
            window.location.reload(true); // (true)Reloads the page from the server (ignoring the cache).

        } catch (error) {
            alert(error)
        } finally{
            setCreds({ userName:"", email: "", pass: "", confPass: "" })
        }


    }

    return (
        <div className="container d-flex flex-column align-items-center">
            <small className="form-text text-muted">Have not created account yet?</small>
            {/* Button trigger modal */}
            <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#signupModal">
                Signup!
            </button>

            {/* Modal */}
            <div className="modal fade" id="signupModal" tabIndex="-1" role="dialog" aria-labelledby="signupModalLabel" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="signupModalLabel">Signup Form</h5>
                        </div>
                        <div className="modal-body">
                            {/* Singup Form */}
                            <div className="container">
                                <div className="form-group my-2">
                                    <label htmlFor="signupInputUserName">Your Name</label>
                                    <input name="userName" onChange={handleInputs} value={creds.userName} type="text" className="form-control" id="signupInputUserName" aria-describedby="userNameHelp" placeholder="Enter Name" />
                                </div>
                                <div className="form-group my-2">
                                    <label htmlFor="signupInputEmail">Email address</label>
                                    <input name="email" onChange={handleInputs} value={creds.email} type="email" className="form-control" id="signupInputEmail" aria-describedby="emailHelp" placeholder="Enter email" />
                                </div>
                                <div className="form-group my-2">
                                    <label htmlFor="signupInputPassword">Password</label>
                                    <input name="pass" onChange={handleInputs} value={creds.pass} type="password" className="form-control" id="signupInputPassword" placeholder="Password" />
                                </div>
                                <div className="form-group my-2">
                                    <label htmlFor="signupInputPasswordConf">Confirm Password</label>
                                    <input name="confPass" onChange={handleInputs} value={creds.confPass} type="password" className="form-control" id="signupInputPasswordConf" placeholder="Password" />
                                </div>
                                <button onClick={handleSignup} type="submit" className="btn btn-primary my-2">Create Account</button>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Signup
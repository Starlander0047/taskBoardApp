import useSignup from "../../customHooks/useSignup"
import Spinner from "../misc/Spinner"


function Signup() {
    
    const { modalCloseRef, creds, handleInputs, handleSignup, loading } =  useSignup()

    return (
        <div className="container my-5 d-flex flex-column align-items-center">
            <small className={` form-text text-muted ${loading? "d-none": ""} `} >Have not created account yet?</small>
            {/* Button trigger modal */}
            <button type="button" className={` btn btn-primary ${loading? "d-none": ""} `} data-bs-toggle="modal" data-bs-target="#signupModal">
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
                            <form className="container" onSubmit={handleSignup}>
                                <div className="form-group my-2">
                                    <label htmlFor="signupInputUserName">Your Name</label>
                                    <input name="userName" minLength={3} onChange={handleInputs} value={creds.userName} type="text" className="form-control" id="signupInputUserName" aria-describedby="userNameHelp" placeholder="Enter Name" />
                                </div>
                                <div className="form-group my-2">
                                    <label htmlFor="signupInputEmail">Email address</label>
                                    <input name="email" onChange={handleInputs} value={creds.email} type="email" className="form-control" id="signupInputEmail" aria-describedby="emailHelp" placeholder="Enter email" />
                                </div>
                                <div className="form-group my-2">
                                    <label htmlFor="signupInputPassword">Password</label>
                                    <input name="pass" minLength={6} onChange={handleInputs} value={creds.pass} type="password" className="form-control" id="signupInputPassword" placeholder="Password" />
                                </div>
                                <div className="form-group my-2">
                                    <label htmlFor="signupInputPasswordConf">Confirm Password</label>
                                    <input name="confPass" minLength={6} onChange={handleInputs} value={creds.confPass} type="password" className="form-control" id="signupInputPasswordConf" placeholder="Password" />
                                </div>
                                <button disabled={(creds.pass!==creds.confPass) || creds.pass.length===0} type="submit" className={`btn btn-primary my-2 ${loading? "d-none": ""} `} >Create Account</button>
                                <Spinner />
                            </form>
                        </div>
                        <div className="modal-footer">
                            <button ref={modalCloseRef} type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Signup

function Signup() {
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
                                    <label htmlFor="signupInputEmail">Email address</label>
                                    <input type="email" className="form-control" id="signupInputEmail" aria-describedby="emailHelp" placeholder="Enter email" />
                                </div>
                                <div className="form-group my-2">
                                    <label htmlFor="signupInputPassword">Password</label>
                                    <input type="password" className="form-control" id="signupInputPassword" placeholder="Password" />
                                </div>
                                <div className="form-group my-2">
                                    <label htmlFor="signupInputPasswordConf">Confirm Password</label>
                                    <input type="password" className="form-control" id="signupInputPasswordConf" placeholder="Password" />
                                </div>
                                <button type="submit" className="btn btn-primary my-2">Create Account</button>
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
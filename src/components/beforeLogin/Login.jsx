import React from "react"
import useLogin from "../../customHooks/useLogin"
import Spinner from "../misc/Spinner"

function Login() {

    const {creds, handleInputs, handleLogin, loading} = useLogin()

    return (
        <form onSubmit={handleLogin}>
            <div className="form-group my-2">
                <label htmlFor="loginInputEmail">Email address</label>
                <input name="email" onChange={handleInputs} value={creds.email} type="email" className="form-control" id="loginInputEmail" aria-describedby="emailHelp" placeholder="Enter email" />
            </div>
            <div className="form-group my-2">
                <label htmlFor="loginInputPassword">Password</label>
                <input minLength={6} name="pass" onChange={handleInputs} value={creds.pass} type="password" className="form-control" id="loginInputPassword" placeholder="Password" />
            </div>
            <button type="submit" className={`btn btn-primary my-2 ${loading ? "d-none" : ""}`} >Submit</button>
            <Spinner />
            
        </form>
    )
}

export default Login
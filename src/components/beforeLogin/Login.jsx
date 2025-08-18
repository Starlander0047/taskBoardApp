import useLogin from "../../customHooks/useLogin"

function Login() {

    const {creds, handleInputs, handleLogin} = useLogin()

    return (
        <>
            <div className="form-group my-2">
                <label htmlFor="loginInputEmail">Email address</label>
                <input name="email" onChange={handleInputs} value={creds.email} type="email" className="form-control" id="loginInputEmail" aria-describedby="emailHelp" placeholder="Enter email" />
            </div>
            <div className="form-group my-2">
                <label htmlFor="loginInputPassword">Password</label>
                <input name="pass" onChange={handleInputs} value={creds.pass} type="password" className="form-control" id="loginInputPassword" placeholder="Password" />
            </div>
            <button onClick={handleLogin} type="submit" className="btn btn-primary my-2">Submit</button>
        </>
    )
}

export default Login

function Login() {
    return (
        <>
            <div className="form-group my-2">
                <label htmlFor="loginInputEmail">Email address</label>
                <input type="email" className="form-control" id="loginInputEmail" aria-describedby="emailHelp" placeholder="Enter email" />
            </div>
            <div className="form-group my-2">
                <label htmlFor="loginInputPassword">Password</label>
                <input type="password" className="form-control" id="loginInputPassword" placeholder="Password" />
            </div>
            <button type="submit" className="btn btn-primary my-2">Submit</button>
        </>
    )
}

export default Login
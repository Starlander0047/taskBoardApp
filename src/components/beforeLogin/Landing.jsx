import Login from "./login"
import Signup from "./signup"


function Landing() {
  return (
    <div>
      <div className="container text-center my-2" >
        <h1>Welcome to Task Board App</h1>
      </div>
      <div className="container">
        <Login />
        <Signup />
      </div>
      <div className="container">
        I am a footer
      </div>
    </div>
  )
}

export default Landing
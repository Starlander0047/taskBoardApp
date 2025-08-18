import Login from "./Login"
import Signup from "./Signup"


function Landing() {

  if (!localStorage.getItem("users")) localStorage.setItem("users", JSON.stringify([]))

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
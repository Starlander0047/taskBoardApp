import React from "react"
import { useSelector } from "react-redux"

function Home() {
  const val = useSelector(state => state.user)
  const user = val.user
  return (
    <div className="container my-4">
      <h1 className="text-center"  >Welcome <span style={{color: "#76bbdc"}} >{user.name} !</span> </h1>
    </div>
  )
}

export default Home
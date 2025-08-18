import { useSelector } from "react-redux"

function Home() {
    const val = useSelector(state => state.user)
    const user = val.user
  return (
    <h1>Welcome {user.name}</h1>
  )
}

export default Home
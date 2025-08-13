import { useSelector } from "react-redux"

function Home() {
    const users = useSelector(state => state.tasks.userList)
    const userID = parseInt(sessionStorage.getItem('authToken'))
    const userInd = users.findIndex(user => user.id === userID)
    const user = users[userInd]
  return (
    <h1>Welcome {user.name}</h1>
  )
}

export default Home
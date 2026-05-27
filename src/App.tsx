import EditableTable from "./components/EditableTable"
import { initialUsers } from "./data"

function App() {
  return (
    <>
      <EditableTable users={initialUsers} />
    </>
  )
}

export default App

import { useState } from 'react'
import type { User } from '../types'
import { TableRow } from './TableRow'

type EditableTableProps = {
  users: User[]
}

export default function EditableTable({ users }: EditableTableProps) {
  const [editID, setEditID] = useState(null);

  // fix types
  function handleEdit(id: any) {
    setEditID(id)
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Age</th>
          <th>Email</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => <TableRow user={user} edit={handleEdit} isEdit={user.id === editID} /> )}
      </tbody>
    </table>
  )
}
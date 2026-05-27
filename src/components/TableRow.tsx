import { useState } from "react"
import type { User, ValidationErrors } from "../types"

type TableRowProps = {
  user: User,
  edit: (id: number) => void,
  isEdit: boolean
}

// TODO: next time: 
// For all conditions useReducer
// Graphic: animated ring (useMemo)
// Design

export function TableRow({ user, edit, isEdit }: TableRowProps) {
  const [draftUser, setDraftUser] = useState<User>(user);
  const [errors, setErrors] = useState<ValidationErrors>();

  function handleNameOnChange(evt) {
    setDraftUser((current) => ({
      ...current, 
      name: evt.target.value
    }))
  }

  function handleAgeOnChange(evt) {
    setDraftUser((current) => ({
      ...current, 
      age: evt.target.value
    }))
  }
  
  function handleEmailOnChange(evt) {
    setDraftUser((current) => ({
      ...current, 
      email: evt.target.value
    }))
  }

  function handleEdit() {
    edit(user.id)
  }

  function isValid() {
    const newErrors: ValidationErrors = {};

    if (!draftUser.name.trim().length) {
      newErrors.name = "Name shouldn't be empty"
    }
    if (!String(draftUser.age).trim().length) {
      newErrors.age = "Age shouldn't be empty"
    }
    if (!draftUser.email.trim().length) {
      newErrors.email = "Email shouldn't be empty"
    }

    setErrors(() => newErrors);
    return Object.keys(newErrors).length === 0
  }

  function handleOnSave() {
    // Validation
    if (!isValid()) {
      return;
    }
    // if valid => send + close edit mode
    edit(null)
    // if not valid => show error for input/s (don't close edit mode)
    // ToDO: input component
  }

  function handleOnCancel() {
    // Roll back to Draft state
    // Close edit mode
    edit(null);
  }

  if (isEdit) {
    return (
      <tr>
        <td>
          <input type="text" value={draftUser.name} onChange={handleNameOnChange} />
          {errors?.name && <span>{errors?.name}</span>}
        </td>
        <td>
          <input type="text" value={draftUser.age} onChange={handleAgeOnChange} />
          {errors?.age && <span>{errors?.age}</span>}
        </td>
        <td>
          <input type="text" value={draftUser.email} onChange={handleEmailOnChange} />
          {errors?.email && <span>{errors?.email}</span>}
        </td>
        <td>
          <button onClick={handleOnSave}>Save</button>
          <button onClick={handleOnCancel}>Cancel</button>
        </td>
      </tr>
    )
  }

  return (
    <tr>
      <td>{user.name}</td>
      <td>{ user.age}</td>
      <td>{user.email}</td>
      <td>
        <button onClick={handleEdit}>Edit</button>
      </td>
    </tr>
  )
}
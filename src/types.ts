export type User = {
  id: number,
  name: string,
  email: string,
  age: number
}

export type ValidationErrors = {
  name?: string,
  email?: string,
  age?: string
}

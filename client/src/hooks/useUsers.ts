import { useState, useEffect } from 'react'
import { User } from '../types'
import { fetchUsers } from '../api/users'

export function useUsers() {
  const [users, setUsers] = useState<User[]>([])
  useEffect(() => { fetchUsers().then(setUsers) }, [])
  return users
}

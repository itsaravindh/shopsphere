/*
 * DEMO AUTHENTICATION ONLY — NOT SECURE.
 * Accounts live in this browser's localStorage and anyone with access to it can edit them.
 * A real application must verify credentials on a server.
 */
import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS } from '../utils/constants'
import { removeOrders } from '../utils/orders'
import { readStorage, writeStorage } from '../utils/storage'

const AuthContext = createContext(null)

// Avoids keeping the typed password as plain text. This is NOT real password security.
async function hashPassword(password, email) {
  const input = `${email}:${password}`
  if (!window.crypto?.subtle) return btoa(encodeURIComponent(input)) // plain-http LAN testing
  const buffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input))
  return Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

const getUsers = () => readStorage(STORAGE_KEYS.users, [])

function saveUsers(users) {
  if (!writeStorage(STORAGE_KEYS.users, users)) {
    throw new Error('Your browser storage is full or blocked.')
  }
}

const toSession = ({ id, name, email, phone, createdAt }) => ({
  id,
  name,
  email,
  phone,
  createdAt,
})

const isSession = (value) => value === null || typeof value?.id === 'string'

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage(STORAGE_KEYS.session, null, isSession)

  const register = useCallback(
    async ({ name, email, password }) => {
      const normalised = email.trim().toLowerCase()
      const users = getUsers()
      if (users.some((account) => account.email === normalised)) {
        throw new Error('An account with this email already exists.')
      }
      const account = {
        id: `u_${Date.now().toString(36)}`,
        name: name.trim(),
        email: normalised,
        phone: '',
        createdAt: new Date().toISOString(),
        passwordHash: await hashPassword(password, normalised),
      }
      saveUsers([...users, account])
      setUser(toSession(account))
    },
    [setUser],
  )

  const login = useCallback(
    async ({ email, password }) => {
      const normalised = email.trim().toLowerCase()
      const hash = await hashPassword(password, normalised)
      const account = getUsers().find(
        (entry) => entry.email === normalised && entry.passwordHash === hash,
      )
      if (!account) throw new Error('Incorrect email or password.')
      setUser(toSession(account))
    },
    [setUser],
  )

  const logout = useCallback(() => setUser(null), [setUser])

  const updateProfile = useCallback(
    ({ name, phone }) => {
      const changes = { name: name.trim(), phone: phone.trim() }
      saveUsers(
        getUsers().map((account) =>
          account.id === user.id ? { ...account, ...changes } : account,
        ),
      )
      setUser({ ...user, ...changes })
    },
    [user, setUser],
  )

  const changePassword = useCallback(
    async ({ currentPassword, newPassword }) => {
      const users = getUsers()
      const account = users.find((entry) => entry.id === user.id)
      if (account?.passwordHash !== (await hashPassword(currentPassword, user.email))) {
        throw new Error('Your current password is incorrect.')
      }
      const passwordHash = await hashPassword(newPassword, user.email)
      saveUsers(
        users.map((entry) => (entry.id === user.id ? { ...entry, passwordHash } : entry)),
      )
    },
    [user],
  )

  const deleteAccount = useCallback(() => {
    saveUsers(getUsers().filter((account) => account.id !== user.id))
    removeOrders(user.id)
    setUser(null)
  }, [user, setUser])

  const value = useMemo(
    () => ({ user, register, login, logout, updateProfile, changePassword, deleteAccount }),
    [user, register, login, logout, updateProfile, changePassword, deleteAccount],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)

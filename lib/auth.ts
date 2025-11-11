"use client"

import { useCallback } from "react"

export interface User {
  email: string
  role: "user" | "admin"
}

export const useAuth = () => {
  const getUser = useCallback((): User | null => {
    if (typeof window === "undefined") return null
    try {
      const user = localStorage.getItem("user")
      return user ? JSON.parse(user) : null
    } catch {
      return null
    }
  }, [])

  const isAuthenticated = useCallback(() => {
    return !!getUser()
  }, [getUser])

  const hasRole = useCallback(
    (role: string) => {
      const user = getUser()
      return user?.role === role
    },
    [getUser],
  )

  const hasAnyRole = useCallback(
    (roles: string[]) => {
      const user = getUser()
      return user ? roles.includes(user.role) : false
    },
    [getUser],
  )

  return {
    user: getUser(),
    isAuthenticated,
    hasRole,
    hasAnyRole,
  }
}

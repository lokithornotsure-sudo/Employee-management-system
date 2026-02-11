import React, { createContext, useEffect, useState } from "react"
import { getLocalStorage, setLocalStorage } from "../utils/LocalStorage"

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    console.log("✅ AuthProvider mounted")

    const storedEmployees = JSON.parse(localStorage.getItem("employees"))

    // ✅ only initialize if missing or broken
    if (!Array.isArray(storedEmployees) || storedEmployees.length === 0) {
      setLocalStorage()
    }

    const { employees } = getLocalStorage()
    setUserData(employees)
  }, [])

  return (
    <AuthContext.Provider value={[userData, setUserData]}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider

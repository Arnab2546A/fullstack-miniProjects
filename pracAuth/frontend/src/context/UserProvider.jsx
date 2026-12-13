import React from 'react'
import {createContext,useState} from 'react'
export const userContext=createContext()



const UserProvider = ({children}) => {
    const [user, setUser] = useState(null)
    const [accessToken, setAccessToken] = useState(null)
    const [email, setEmail] = useState(null)
    const [loading,setLoading]=useState(null)

    const value={
        user,
        setUser,
        accessToken,
        setAccessToken,
        email,
        setEmail,
        loading,
        setLoading
    }
  return (
    <div>
        <userContext.Provider value={value}>
            {children}
        </userContext.Provider>
    </div>
  )
}

export default UserProvider
import { getMe } from "./services/auth.api"
import { createContext,useState,useEffect } from "react";


export const AuthContext = createContext()


export const AuthProvider = ({ children }) => { 

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    


    useEffect(() => {
        let active = true
        getMe().then(data => { if (active) setUser(data.user) }).catch(() => {}).finally(() => { if (active) setLoading(false) })
        return () => { active = false }
    }, [])
    return (
        <AuthContext.Provider value={{user,setUser,loading,setLoading}} >
            {children}
        </AuthContext.Provider>
    )

    
}
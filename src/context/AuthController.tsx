import {createContext, useState, useContext} from "react";
import { api } from "../api/axios";

interface AuthCtx{
    token: string | null;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void;
    register: (username: string, email: string, password: string, fullName: string) => Promise<void>;
}

const AuthContext = createContext<AuthCtx | null> (null);

export function AuthProvider({children}: {children: React.ReactNode}){
    const [token, setToken] = useState<string | null>(localStorage.getItem("jwt"));

const login = async (username: string, password: string) => {
    const {data} = await api.post("/auth/login", {username, password});
    localStorage.setItem("jwt", data.token);
    setToken(data.token);
}

const logout = () => {
    localStorage.removeItem("jwt");
    setToken(null);
}

const register = async (username: string, email: string, password: string, fullName: string) => {
    await api.post("/auth/register", {username, email, password, fullName});
}

return (
    <AuthContext.Provider value={{token, login,  register, logout}}>
        {children}
    </AuthContext.Provider>
)
}




export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}






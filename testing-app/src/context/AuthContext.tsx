import {createContext, useState, type ReactNode } from "react";

export type Role = "student" | "admin";

interface AuthProvideProps {
   children: ReactNode;
}

interface AuthContextType {
   role: Role | null;
   login: (role: Role,rememberMe:boolean) => void;
   logout: () => void;
}
export const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = "role";
function getRole(): Role | null {
   const sevedRole = localStorage.getItem(STORAGE_KEY)||
    sessionStorage.removeItem(STORAGE_KEY);
   return sevedRole === "student" || sevedRole === "admin" ? sevedRole : null;
}

export function AuthProvider({children}:AuthProvideProps) {
   const [role, setRole] = useState(getRole);
   function login(newRole: Role,rememberMe:boolean) {
      console.log(newRole);
         console.log(rememberMe);
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
      if(rememberMe){
         localStorage.setItem(STORAGE_KEY,newRole);
      }else{
           sessionStorage.setItem(STORAGE_KEY,newRole);
      }
      setRole(newRole);
   }
   function logout() {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
      setRole(null);
   }
   return (
      <AuthContext value={{ role, login, logout }}>{children}</AuthContext>
   );
}



 
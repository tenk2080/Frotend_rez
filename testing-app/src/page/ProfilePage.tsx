import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export function ProfilePage() {
  //@ts-ignore
  const {role,logout} = useContext(AuthContext);
  return (
    <section>
      <h2>Профиль</h2>
      <h4>{role}</h4>
      <button onClick={()=>logout()}>выйти</button>
    </section>
  );
}
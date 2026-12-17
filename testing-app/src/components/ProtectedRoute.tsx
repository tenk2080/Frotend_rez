import { Navigate, Outlet, useParams } from "react-router";
interface ProtectedRouteProps{
     isCheking :boolean;
     isAuth :boolean;
}

export function ProtectedRoute({isCheking,isAuth}:ProtectedRouteProps) {
    if(isCheking){
        return <h2>Проверяем юзера</h2>;
    }
    if(!isAuth){
         return <Navigate to="/login" replace />;
    }
  return (
   <Outlet/>
  );
}
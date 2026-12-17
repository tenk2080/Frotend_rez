import { BrowserRouter, Route, Routes } from "react-router"
import { TestPage } from "./page/TestPage"
import { StatisticPage } from "./page/StatisticPage"
import { ErrorPage } from "./page/ErrorPage"
import { AdminPage } from "./page/AdminPage"
import { ProfilePage } from "./page/ProfilePage"
import { LoginPage } from "./page/LoginPage"
 import { AppLayout } from "./components/AppLayout"
import { TestsPage } from "./page/TestsPage"
import { ProtectedRoute } from "./components/ProtectedRoute"
import { ResultPage } from "./page/ResultPage"
import { createContext, useState } from "react"
import { AuthProvider } from "./context/AuthContext"

export const NameContext = createContext("пользователь");

function App() {
  const isCheking = false;
  const isAuth = true;
  const [userName, setUsername] = useState("user");
  localStorage.setItem("useData", "5555");
  const useData = localStorage.getItem("userData");
  console.log(useData);
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route
              element={
                <ProtectedRoute
                  isCheking={isCheking}
                  isAuth={isAuth}
                />
              }
            />
            <Route path="/result" element={<ResultPage />} />
            <Route path="/tests" element={<TestsPage />} />
            <Route path="/tests/:testsId" element={<TestPage />} />
            <Route path="/statistic" element={<StatisticPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<ErrorPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App

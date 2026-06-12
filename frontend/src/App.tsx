import { Route, Routes } from "react-router"
import { Feed } from "./feed"
import { RootLayout } from "./components/layout"

export function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Feed />} />
      </Route>

      {/* <Route element={<AuthLayout />}>
    <Route path="login" element={<Login />} />
    <Route path="register" element={<Register />} />
  </Route> */}
    </Routes>
  )
}

export default App

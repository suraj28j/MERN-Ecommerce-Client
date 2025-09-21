// import './App.css'
// import { Button } from './components/ui/button'

import { Route, Routes } from "react-router-dom"
import AuthLayout from "./components/auth/Layout"
import AuthLogin from "./pages/auth/Login"
import AuthRegister from "./pages/auth/Register"

function App() {

  return (
    <div className="flex flex-col over-flow-hedden bg-white">
      <h1>Header Component</h1>

      <Routes>
        <Route path="/auth" element={<AuthLayout/>} >
          <Route path="login" element={<AuthLogin/>} />
          <Route path="register" element={<AuthRegister/>} />
        </Route>
      </Routes>
    </div >
  )
}

export default App

//app.jsx
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import './App.css'
import Home from './Components/Home'
import AdminLogin from './Components/Admin/AdminLogin'
import AdminView from './Components/Admin/AdminView'
import UserRegister from './Components/User/UserRegister'
import UserLogin from './Components/User/UserLogin'
import GenetrateIdCard from './Components/User/GenetrateIdCard'
import UserView from './Components/User/UserView'
function App() {
  return (
    <>
        <div className='container-fluid'>
          <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home/>}/>
            {/* admin routes */}
            <Route path="/admin-login" element={<AdminLogin/>}/>
            <Route path="/admin-view" element={<AdminView/>}/>
            {/* user routes */}
            <Route path="/user-register" element={<UserRegister/>}/>
            <Route path="/user-login" element={<UserLogin/>}/>
            <Route path="/user-generate-card" element={<GenetrateIdCard/>}/>
            <Route path="/user-view" element={<UserView/>}/>
          </Routes>
          </BrowserRouter>
        </div>
    </>
  )
}

export default App

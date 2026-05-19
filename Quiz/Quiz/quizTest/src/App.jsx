import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './components/Register'
import Login from './components/Login'
import Test from './components/Test'
import Subjects from './components/Subjects'
import TestPage from './components/TestPage'
import NavBar from './components/NavBar'
import 'bootstrap/dist/css/bootstrap.min.css'
import AdminLogin from './components/AdminLogin'
import Admin from './components/Admin'
import LandingPage from './components/LandingPage'
import AddQuestion from './components/AddQuestion'
import MyAccount from './components/MyAccount'
import UsersManage from './components/UsersManage'
import Home from './components/Home'

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/home' element={<Home />} />
        <Route path='/usersmanage' element={<UsersManage />} />
        <Route path='/myaccount' element={<MyAccount />} />
        <Route path='/addquestions' element={<AddQuestion />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/adminlogin' element={<AdminLogin />} />
        <Route path='/admin' element={<Admin />} />
        <Route path='/test' element={<Test />} />
        <Route path="/subjects/:standardId" element={<Subjects />} />
        <Route path='/testpage/:standardId/:subjectId' element={<TestPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
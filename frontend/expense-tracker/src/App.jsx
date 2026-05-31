import React from 'react'
import{
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom"
import Login from './Pages/Auth/Login'
import SignUp from './Pages/Auth/SignUp';
import Home from './Pages/Auth/Dashboard/Home';
import Income from './Pages/Auth/Dashboard/Income';
import Expense from './Pages/Auth/Dashboard/Expense';
import UserProvider from './Context/userContext';
import { Toaster } from 'react-hot-toast';
import NotFound from './Pages/Auth/NotFound';


const App = () => {
  return (
    <UserProvider>
    <div>
    <Router>
      <Routes>
        <Route path='/' element={<Root/>}/>
        <Route path='/login' exact element={<Login/>}/>
        <Route path='/signup' exact element={<SignUp/>}/>
        <Route path='/dashboard' exact element={<Home/>}/>
        <Route path='/income' exact element={<Income/>}/>
        <Route path='/expense' exact element={<Expense/>}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>
    </Router>
   </div>

   <Toaster 
    toastOptions={{
      className:"",
      style:{
        fontSize:"13px"
      },
    }}
    />
   </UserProvider>
  )
}


const Root=()=>{
  // check if token exist in localstorage
  const isAuthenticated=!!localStorage.getItem("token");
  // redirect to dashboard if authenticated, otherwise to login
  return isAuthenticated ? (
    <Navigate to="/dashboard"/>
  ) : (
    <Navigate to="/login"/>
  )

}

export default App



import Footer from './components/Footer'
import Header from './users/components/Header'
import { Route, Routes } from 'react-router-dom'
import Home from './users/pages/Home'
import Auth from './pages/Auth'
import PageNotFound from './pages/PageNotFound'
import { useState } from 'react'
import { useEffect } from 'react'
import Preloader from './components/Preloader'
import Careers from './users/pages/Careers'
import Contact from './users/pages/Contact'
import AllBooks from './users/pages/AllBooks'
import Profile from './users/pages/Profile'
import AdminHome from './admin/pages/AdminHome'
import AdminBooks from './admin/pages/AdminBooks'
import AdminSettings from './admin/pages/AdminSettings'
import Viewbook from './users/pages/Viewbook'
import PaymentSuccess from './users/pages/PaymentSuccess'
import PaymentError from './users/pages/PaymentError'

function App() {

  const [loading,setLoading] = useState(false)

  useEffect(()=>{
    setTimeout(()=>{
      setLoading(true)
    },3000)
  },[])

  return (
    <>
      {/* <Header/> */}
        <Routes>
          <Route path='/' element={loading? <Home/> : <Preloader/>} />
          {/* <Route path='/careers' element={<Careers/>} /> */}
          <Route path='/contact' element={<Contact/>} />
          <Route path='/all-books' element={<AllBooks/>} />
          <Route path='/login' element={<Auth/>} />
          <Route path='/register' element={<Auth register/>} />
          <Route path='/profile' element={<Profile/>} />
          <Route path='/admin-home' element={loading ? <AdminHome/> : <Preloader/> } />
          <Route path='/admin-books' element={ <AdminBooks/> } />
          <Route path='/admin-settings' element={ <AdminSettings/> } />
          <Route path='/view-books/:id' element={ <Viewbook/> } />
          
          <Route path='/payment-success' element={<PaymentSuccess/>}/>
          <Route path='/payment-error' element={<PaymentError/>}/>

          <Route path='*' element={<PageNotFound/>} />
        </Routes>
      {/* <Footer/> */}
    </>
  )
}

export default App

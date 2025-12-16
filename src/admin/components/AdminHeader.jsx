import { faFacebookF, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faAddressCard, faBars, faPowerOff, faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const AdminHeader = () => {
  const navigate = useNavigate()
   const [status, setStatus] = useState(false)
  const [dropDownStatus, setDropDownStatus] = useState(false)

  const toggleMenu = () => {
    setStatus(!status)
  }

  const logout = () => {
    sessionStorage.clear()
    navigate("/")
  }

  return (
    <>
        <div className='flex justify-between items-center border px-20 py-2'>
                <div className='flex items-center'>
                  <img src="https://png.pngtree.com/png-vector/20241225/ourmid/pngtree-stylized-vector-book-icon-illustration-png-image_14892336.png" alt="" style={{ width: '50px', height: '50px' }} />
                {/* </div>
                <div className='flex justify-center items-center'> */}
                  <h1 className='text-3xl'>BOOKSTORE</h1>
                </div>
                <button onClick={logout} className='border border-black rounded px-3 py-2 me-3 hover:bg-black hover:text-white'><FontAwesomeIcon icon={faUser} className='me-2' />Logout</button>
        </div>
        <marquee direction="left" className='p-3 bg-gray-900 text-white'>
            Welcome, Admin ! You're all set to manage and monitor the system. Let's get to Work!
        </marquee>
        
    </>
  )
}

export default AdminHeader
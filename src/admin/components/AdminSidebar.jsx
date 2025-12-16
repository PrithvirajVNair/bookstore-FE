import { faHouse } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { serverURL } from '../../services/serverURL'
import { adminProfileUpdateContext } from '../../context/ContextShare'

const AdminSidebar = () => {

    const [HomeStatus, setHomeStatus] = useState(false)
    const [BookStatus, setBookStatus] = useState(false)
    const [SettingsStatus, setSettingsStatus] = useState(false)
    const {adminProfileStatus} = useContext(adminProfileUpdateContext)
    const [adminDetails, setadminDetails] = useState({
        username: "",
        password: "",
        cPassword: "",
        profile: ""
    })
    console.log(adminProfileStatus);
    
    const navigate = useNavigate()

    useEffect(() => {
        // console.log(location.pathname);
        if (location.pathname == '/admin-home') {
            setHomeStatus(true)
        } else if (location.pathname == '/admin-books') {
            setBookStatus(true)
        } else if (location.pathname == '/admin-settings') {
            setSettingsStatus(true)
        } else {
            console.log('No Such Page');

        }
        if (sessionStorage.getItem("token")) {
            const user = JSON.parse(sessionStorage.getItem("existingUser"))
            setadminDetails({ username: user.username, profile:user.profile })
        }

    }, [adminProfileStatus])

    const pageSwap = (data) => {
        if (data == 'home') {
            navigate('/admin-home')
        }
        else if (data == 'books') {
            navigate('/admin-books')
        }
        else if (data == 'settings') {
            navigate('/admin-settings')
        }
        else {
            navigate('*')
        }
    }

    return (
        <>
            <div className='flex justify-center flex-col items-center'>
                <img className='' src={adminDetails.profile == "" ? "https://img.freepik.com/premium-vector/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.jpg?semt=ais_hybrid&w=740&q=80": `${serverURL}/upload/${adminDetails.profile}`} style={{ width: '150px', height: '150px', borderRadius: '50%' }} alt="" />

                <h1 className='mt-5'>{adminDetails.username}</h1>

                <div className='my-5'>
                    <div className='mb-3'>
                        <input type="radio" id='home' name='filter' readOnly checked={HomeStatus} />
                        <label htmlFor="home" className='ms-3' onClick={() => pageSwap('home')}><FontAwesomeIcon icon={faHouse} className='me-3' /> Home</label>
                    </div>
                    <div className='mb-3'>
                        <input type="radio" id='books' name='filter' readOnly checked={BookStatus} />
                        <label htmlFor="books" className='ms-3' onClick={() => pageSwap('books')}><FontAwesomeIcon icon={faHouse} className='me-3' /> All Books</label>
                    </div>
                    <div className='mb-3'>
                        <input type="radio" id='settings' name='filter' readOnly checked={SettingsStatus} />
                        <label htmlFor="settings" className='ms-3' onClick={() => pageSwap('settings')}><FontAwesomeIcon icon={faHouse} className='me-3' /> Settings</label>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AdminSidebar
import { faFacebookF, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faAddressCard, faBars, faPowerOff, faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useState } from 'react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { userProfileUpdateContext } from '../../context/ContextShare'
import { serverURL } from '../../services/serverURL'

const Header = () => {

  const [status, setStatus] = useState(false)
  const [dropDownStatus, setDropDownStatus] = useState(false)
  const [token, setToken] = useState("")
  const [profile, setProfile] = useState("")
  const { userProfileStatus } = useContext(userProfileUpdateContext)

  // console.log(token);

  const toggleMenu = () => {
    setStatus(!status)
  }

  const navBarList = [
    { text: 'Home', link: '/' },
    { text: 'Books', link: '/all-books' },
    // { text: 'Careers', link: '/careers' },
    { text: 'Contact', link: '/contact' }
  ]

  const handleLogOut = () => {
    sessionStorage.clear()
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const token = sessionStorage.getItem("token")
      setToken(token)
      const users = JSON.parse(sessionStorage.getItem("existingUser"))
      setProfile(users.profile)
    }
  }, [userProfileStatus])

  return (
    <>
      <div className='grid grid-cols-3'>
        <div>
          <img src="https://png.pngtree.com/png-vector/20241225/ourmid/pngtree-stylized-vector-book-icon-illustration-png-image_14892336.png" alt="" style={{ width: '50px', height: '50px' }} />
        </div>
        <div className='flex justify-center items-center'>
          <h1 className='text-3xl'>BOOKSTORE</h1>
        </div>
        <div className='md:flex justify-end items-center hidden'>
          <FontAwesomeIcon icon={faInstagram} className='me-3' />
          <FontAwesomeIcon icon={faTwitter} className='me-3' />
          <FontAwesomeIcon icon={faFacebookF} className='me-3' />

          {!token ? <Link to={'/login'}><button className='border border-black rounded px-3 py-2 me-3'><FontAwesomeIcon icon={faUser} className='me-2' />Login</button></Link>
            :
            // dropdown
            <div className="relative inline-block text-left">
              <div>
                <button
                  type="button"
                  className="inline-flex w-full items-center justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs  hover:bg-gray-50"
                  id="menu-button"
                  aria-expanded="true"
                  aria-haspopup="true"
                  onClick={() => setDropDownStatus(!dropDownStatus)}
                >

                  <img src={profile == ""
                    ? "https://img.freepik.com/premium-vector/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.jpg?semt=ais_hybrid&w=740&q=80"
                    : profile?.startsWith("https://lh3.googleusercontent.com")
                      ? profile
                      : `${serverURL}/upload/${profile}`} alt="UserLogin" style={{ width: "40px", height: '40px', borderRadius: "50%" }} />

                </button>
              </div>

              {dropDownStatus &&
                <div
                  className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden"
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby="menu-button"
                  tabIndex="-1"
                >
                  <div className="py-1" role="none">
                    <Link to={'/profile'}>
                      <p
                        className="block px-4 py-2 text-sm text-gray-700"
                        role="menuitem"
                        tabIndex="-1"
                        id="menu-item-0"
                      >
                        <FontAwesomeIcon icon={faAddressCard} className="me-2" />{" "}
                        Profile
                      </p>
                    </Link>
                    <Link to={'/login'}>
                      <button
                        onClick={handleLogOut}
                        className="block px-4 py-2 text-sm text-gray-700"
                        role="menuitem"
                        tabIndex="-1"
                        id="menu-item-1"
                      >
                        <FontAwesomeIcon icon={faPowerOff} className="me-2" />
                        Logout
                      </button>
                    </Link>
                  </div>
                </div>}
            </div>
          }

        </div>
      </div>
      <nav className='p-3 w-full bg-gray-900 text-white md:flex justify-center items-center'>
        <div className='flex justify-between px-3 md:hidden'>
          <button onClick={toggleMenu} className='text-2xl flex items-center justify-center'><FontAwesomeIcon icon={faBars} /></button>
          {/* <Link to={'/login'}><button className='border border-black rounded px-3 py-2'><FontAwesomeIcon icon={faUser} className='me-2' />Login</button></Link> */}

          {/* // dropdown */}
          <div className="relative inline-block text-left">
            <div>
              <button
                type="button"
                className="inline-flex w-full items-center justify-center gap-x-1.5 rounded-md bg-gray-900 px-2 py-1 text-sm font-semibold text-gray-900 shadow-xs  hover:bg-gray-50"
                id="menu-button"
                aria-expanded="true"
                aria-haspopup="true"
                onClick={() => setDropDownStatus(!dropDownStatus)}
              >

                <img src={profile == ""
                    ? "https://img.freepik.com/premium-vector/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.jpg?semt=ais_hybrid&w=740&q=80"
                    : profile?.startsWith("https://lh3.googleusercontent.com")
                      ? profile
                      : `${serverURL}/upload/${profile}`} alt="UserLogin" style={{ width: "30px", height: '30px', borderRadius: "50%" }} />

              </button>
            </div>

            {dropDownStatus &&
              <div
                className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden"
                role="menu"
                aria-orientation="vertical"
                aria-labelledby="menu-button"
                tabIndex="-1"
              >
                <div className="py-1" role="none">
                  <Link to={'/profile'}>
                    <p
                      className="block px-4 py-2 text-sm text-gray-700"
                      role="menuitem"
                      tabIndex="-1"
                      id="menu-item-0"
                    >
                      <FontAwesomeIcon icon={faAddressCard} className="me-2" />{" "}
                      Profile
                    </p>
                  </Link>
                  <Link to={'/login'}>
                    <button
                      className="block px-4 py-2 text-sm text-gray-700"
                      role="menuitem"
                      tabIndex="-1"
                      id="menu-item-1"
                    >
                      <FontAwesomeIcon icon={faPowerOff} className="me-2" />
                      Logout
                    </button>
                  </Link>
                </div>
              </div>}
          </div>
        </div>

        <ul className={`${status ? 'py-3' : 'hidden'} md:flex`}>
          {
            navBarList.map((navList) => (
              <li className='mx-4 text-center'><a href={navList.link}>{navList.text}</a></li>
            ))
          }
        </ul>
      </nav>
    </>
  )
}

export default Header
import React, { useContext, useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons'
import { toast, ToastContainer } from 'react-toastify'
import { adminProfileUpdateAPI } from '../../services/allAPIs'
import { serverURL } from '../../services/serverURL'
import { adminProfileUpdateContext } from '../../context/ContextShare'

const AdminSettings = () => {

  const [token, setToken] = useState("")
  const [adminDetails, setadminDetails] = useState({
    username: "",
    password: "",
    cPassword: "",
    profile: ""
  })
  const [preview, setPreview] = useState("")
  const [existingImg, setExistingImg] = useState("")
  const [updateStatus, setUpdateStatus] = useState({})
  const {adminProfileStatus,setAdminProfileStatus} = useContext(adminProfileUpdateContext)
  console.log(adminDetails);

  const handleFileAdd = (event) => {
    const e = event.target.files[0]
    setadminDetails({ ...adminDetails, profile: e })
    if (e != "") {
      const url = URL.createObjectURL(e)
      setPreview(url)
    }
  }

  const handleReset = () => {
    if (sessionStorage.getItem("token")) {
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      setadminDetails({ username: user.username, password: user.password, cPassword: user.password })
      setExistingImg(user.profile)
    }
    setPreview("")
  }

  const handleUpdate = async () => {
    const { username, password, cPassword, profile } = adminDetails
    if (!username || !password || !cPassword) {
      toast.info("Please enter Details...")
    }
    else {

      if (password != cPassword) {
        toast.warning("Password Must Match!!!")
      }
      else {
        if (preview) {
          const reqHeader = {
            "Authorization": `Bearer ${token}`
          }
          const reqBody = new FormData()

          for (let key in adminDetails) {
            reqBody.append(key, adminDetails[key])
          }
          const result = await adminProfileUpdateAPI(reqBody, reqHeader)
          console.log(result);
          if(result.status == 200){
            toast.success("Profile Updated")
            sessionStorage.setItem("existingUser",JSON.stringify(result.data))
            setUpdateStatus(result.data)
            setAdminProfileStatus(result.data)
          }
          else{
            toast.error("Something Went Wrong...")
            setUpdateStatus({})
          }
        }
        else {
          const reqHeader = {
            "Authorization": `Bearer ${token}`
          }
          const result = await adminProfileUpdateAPI({ username, password, profile: existingImg }, reqHeader)
          console.log(result);
          if(result.status == 200){
            toast.success("Profile Updated")
            sessionStorage.setItem("existingUser",JSON.stringify(result.data))
            setUpdateStatus(result.data)
            setAdminProfileStatus(result.data)
          }
          else{
            toast.error("Something Went Wrong...")
            setUpdateStatus({})
          }
        }
      }



    }
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const token = sessionStorage.getItem("token")
      setToken(token)
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      setadminDetails({ username: user.username, password: user.password, cPassword: user.password })
      setExistingImg(user.profile)
    }
  }, [updateStatus])

  return (
    <>
      <AdminHeader />
      <div className='grid grid-cols-[1fr_4fr]'>
        <div className='bg-blue-200'><AdminSidebar /></div>
        {/* Settings Content */}
        <div className="p-10">
          <h1 className="text-2xl text-center mb-8 font-semibold text-gray-800">Settings</h1>

          <div className="flex flex-col md:flex-row justify-center items-start gap-10 px-5 md:px-20">
            {/* Left Paragraph */}
            <div className="text-gray-700 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Omnis, eum explicabo dicta commodi aliquam porro fugiat alias impedit dignissimos accusantium officia consequatur doloribus provident quo nisi soluta atque cupiditate quod.
              <br /><br />
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique, praesentium. In repudiandae ullam et itaque officia, quia quo rerum delectus, sequi distinctio ipsa atque architecto, incidunt mollitia ea labore natus!
            </div>

            {/* Right Card */}
            <div className="flex justify-center items-center">
              <div className="bg-blue-200 p-8 rounded-lg shadow-lg w-96">
                {/* Profile Icon */}
                <div className="flex justify-center mb-6 relative">
                  <div className="w-24 h-24 bg-white rounded-full flex justify-center items-center border-4 border-white shadow-md">
                    <img src={preview ? preview : `${serverURL}/upload/${existingImg}`} alt="" className='w-20 h-20' style={{ borderRadius: '50%' }} />
                  </div>

                  {/* Edit Icon */}
                  <label htmlFor='profile'>
                    <div className="absolute bottom-2 right-36 bg-yellow-400 p-2 rounded-full cursor-pointer shadow-md hover:bg-yellow-500 transition text-xs">
                      <FontAwesomeIcon icon={faPenToSquare} />
                    </div>
                    <input onChange={e => handleFileAdd(e)} id='profile' className='hidden' type="file" />
                  </label>
                </div>

                {/* Input Fields */}
                <div className="space-y-4">
                  <input
                    value={adminDetails.username}
                    onChange={e => setadminDetails({ ...adminDetails, username: e.target.value })}
                    type="text"
                    placeholder="Username"
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <input
                    value={adminDetails.password}
                    onChange={e => setadminDetails({ ...adminDetails, password: e.target.value })}
                    type="password"
                    placeholder="Password"
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <input
                    value={adminDetails.cPassword}
                    onChange={e => setadminDetails({ ...adminDetails, cPassword: e.target.value })}
                    type="password"
                    placeholder="Confirm Password"
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

                {/* Buttons */}
                <div className="flex justify-between mt-6">
                  <button onClick={handleReset} type='button' className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-md transition">Reset</button>
                  <button onClick={handleUpdate} type='button' className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md transition">Update</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer theme='colored' position='top-center' autoClose={2000} />
      <Footer />
    </>
  )
}

export default AdminSettings
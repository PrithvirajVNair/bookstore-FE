import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useEffect, useState } from 'react'
import { serverURL } from '../../services/serverURL'
import { userProfileUpdateAPI } from '../../services/allAPIs'
import { toast, ToastContainer } from 'react-toastify'
import { userProfileUpdateContext } from '../../context/ContextShare'

const EditProfile = () => {

    const [offCanvas, setOffCanvas] = useState(false)

    const [userDetails, setUserDetails] = useState({
        username: "",
        password: "",
        cPassword: "",
        profile: "",
        bio: ""
    })
    // console.log(userDetails);
    
    const [preview, setPreview] = useState("")
    const [existingImg, setExistingImg] = useState("")
    const [token, setToken] = useState("")
      const [updateStatus, setUpdateStatus] = useState({})
      const {setUserProfileStatus} = useContext(userProfileUpdateContext)

    const handleFileAdd = (event) => {
        const e = event.target.files[0]
        setUserDetails({ ...userDetails, profile: e })
        if (e != "") {
            const url = URL.createObjectURL(e)
            setPreview(url)
        }
    }

      const handleUpdate = async () => {
        const { username, password, cPassword, profile, bio } = userDetails
        if (!username || !password || !cPassword || !bio) {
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
    
              for (let key in userDetails) {
                reqBody.append(key, userDetails[key])
              }
              const result = await userProfileUpdateAPI(reqBody, reqHeader)
              console.log(result);
              if(result.status == 200){
                toast.success("Profile Updated")
                sessionStorage.setItem("existingUser",JSON.stringify(result.data))
                setUpdateStatus(result.data)
                setUserProfileStatus(result.data)
                setOffCanvas(false)
              }
              else{
                toast.error("Something Went Wrong...")
                setUpdateStatus({})
                handleReset()
              }
            }
            else {
              const reqHeader = {
                "Authorization": `Bearer ${token}`
              }
              const result = await userProfileUpdateAPI({ username, password, profile: existingImg, bio }, reqHeader)
              console.log(result);
              if(result.status == 200){
                toast.success("Profile Updated")
                sessionStorage.setItem("existingUser",JSON.stringify(result.data))
                setUpdateStatus(result.data)
                setUserProfileStatus(result.data)
                setOffCanvas(false)
              }
              else{
                toast.error("Something Went Wrong...")
                setUpdateStatus({})
                handleReset()
              }
            }
          }
    
    
    
        }
      }

    const handleReset = () => {
        if (sessionStorage.getItem("token")) {
            const user = JSON.parse(sessionStorage.getItem("existingUser"))
            setUserDetails({ username: user.username, password: user.password, cPassword: user.password, bio: user.bio })
            setExistingImg(user.profile)
        }
        setPreview("")
    }

    useEffect(() => {
        if (sessionStorage.getItem("token")) {
            const token = sessionStorage.getItem("token")
            setToken(token)
            const user = JSON.parse(sessionStorage.getItem("existingUser"))
            setUserDetails({ username: user.username, password: user.password, cPassword: user.password, bio: user.bio })
            setExistingImg(user.profile)
        }
    }, [updateStatus])

    return (
        <>
            <button onClick={() => setOffCanvas(true)} className='bg-blue-500 text-white py-2 px-3 border border-white rounded hover:bg-white hover:text-blue-500 hover:border-blue-500'>Edit</button>

            {/* offcanvas */}
            {
                offCanvas &&
                <div className='fixed bg-black/50 inset-0'>

                </div>
            }
            <div className={`fixed inset-0 transform transition-transform duration-200 ease-in-out ${offCanvas ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className='grid grid-cols-4'>
                    <div>
                        <div className='flex justify-between items-center bg-gray-900 text-white'>
                            <h3 className='text-2xl px-5'>Edit User Profile</h3>
                            <button onClick={() => setOffCanvas(false)} className='hover:text-red-500'><FontAwesomeIcon icon={faXmark} className='p-3 pe-5 text-3xl' /></button>
                        </div>
                        <div className='bg-white h-screen'>
                            <div className='flex flex-col justify-center items-center mx-5'>
                                <div>
                                    {
                                        existingImg== ""?
                                        <img className='' src={ preview? preview : "https://img.freepik.com/premium-vector/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.jpg?semt=ais_hybrid&w=740&q=80"} style={{ width: '150px', height: '150px', borderRadius: '50%' }} alt="" />
                                    :
                                    existingImg.startsWith("https://lh3.googleusercontent.com") ?
                                    <img className='' src={ preview? preview : existingImg } style={{ width: '150px', height: '150px', borderRadius: '50%' }} alt="" />
                                    :
                                    <img className='' src={ preview? preview : `${serverURL}/upload/${existingImg}` } style={{ width: '150px', height: '150px', borderRadius: '50%' }} alt="" />
                                    }
                                    <input onChange={e=>handleFileAdd(e)} type="file" />
                                    </div>
                               
                                <div className='w-full my-5'>
                                    <input value={userDetails.username} onChange={e=>setUserDetails({...userDetails,username:e.target.value})} type="text" placeholder='Username' className='p-2 bg-white rounded placeholder-gray-300 w-full border mb-5' />
                                    <input value={userDetails.password} onChange={e=>setUserDetails({...userDetails,password:e.target.value})} type="text" placeholder='Password' className='p-2 bg-white rounded placeholder-gray-300 w-full border mb-5' />
                                    <input value={userDetails.cPassword} onChange={e=>setUserDetails({...userDetails,cPassword:e.target.value})} type="text" placeholder='Confirm Password' className='p-2 bg-white rounded placeholder-gray-300 w-full border mb-5' />
                                    <textarea value={userDetails.bio} onChange={e=>setUserDetails({...userDetails,bio:e.target.value})} rows={5} placeholder='Description' className='p-2 bg-white rounded placeholder-gray-300 w-full border mb-5' />
                                </div>
                                <div className='flex justify-center items-center'>
                                    <button onClick={handleReset} className='mx-2 bg-orange-600 text-white py-1 px-2 border border-white hover:border hover:border-orange-600 hover:text-orange-600 hover:bg-white rounded'>Reset</button>
                                    <button onClick={handleUpdate}  className='mx-2 bg-green-600 text-white py-1 px-2 border border-white hover:border hover:border-green-600 hover:text-green-600 hover:bg-white rounded'>Submit</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div></div>
                    <div></div>
                    <div></div>
                </div>
            </div>
            <ToastContainer theme='colored' position='top-center' autoClose={2000} />
        </>
    )
}

export default EditProfile
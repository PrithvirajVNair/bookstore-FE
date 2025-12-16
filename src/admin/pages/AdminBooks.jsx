import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSquarePlus } from '@fortawesome/free-solid-svg-icons'
import { approveBooksAPI, getAllAdminBooksAPI, getAllUsersAPI } from '../../services/allAPIs'
import { toast, ToastContainer } from 'react-toastify'


const AdminBooks = () => {

  const [sellStatus, setSellStatus] = useState(true)
  const [userBookStatus, setUserBookStatus] = useState(false)
  const [purchaseStatus,setPurchaseStatus] = useState(false)
  const [bookDetails, setBookDetails] = useState([])
  const [token, setToken] = useState("")
  const [users,setUsers] = useState([])

  const getAllAdminBooks = async (token) => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllAdminBooksAPI(reqHeader)
    console.log(result.data);
    if (result.status == 200) {
      setBookDetails(result.data)
    }
  }

  const approveBook = async (data) => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await approveBooksAPI(reqHeader, data)
    console.log(result.data);
    if (result.status == 200) {
      getAllAdminBooks(token)
    }
    else (
        toast.info("s")
      )

  }

  const getAllUsers = async() => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllUsersAPI(reqHeader)
    console.log(result);
    setUsers(result.data)
    
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const token = sessionStorage.getItem("token")
      getAllAdminBooks(token)
      setToken(token)
    }
    if(userBookStatus==true){
      getAllUsers()
    }
  }, [userBookStatus])

  return (
    <>
      <AdminHeader />
      <div className='grid grid-cols-[1fr_4fr]'>
        <div className='bg-blue-200'>
          <AdminSidebar />
        </div>
        <div className="p-6">
          {/* Tabs */}
          <div className='flex justify-center items-center my-5'>
            <p onClick={() => { setSellStatus(true); setUserBookStatus(false); setPurchaseStatus(false) }} className={sellStatus ? 'p-4 text-blue-600 border-l border-t border-r border-gray-200' : userBookStatus ? 'p-4 text-black border-gray-200' : 'p-4 text-black border-gray-200'}>Book List</p>
            <p onClick={() => { setSellStatus(false); setUserBookStatus(true); setPurchaseStatus(false) }} className={userBookStatus ? 'p-4 text-blue-600 border-l border-t border-r border-gray-200' : sellStatus ? 'p-4 text-black border-gray-200' : 'p-4 text-black border-gray-200'}>User</p>
          </div>

          {/* Book Section */}
          {sellStatus && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-full gap-6">
              {
                bookDetails?.length > 0 ?
                  bookDetails.map((book, index) => (
                    <div
                      key={index}
                      className={`p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 `}
                    >
                      <img
                        src={book.imageURL}
                        alt="book cover"
                        className="w-full h-72 object-cover rounded-md"
                      />
                      <div className="flex flex-col justify-center items-center mt-4">
                        <p className="text-gray-600">{book.author}</p>
                        <h3 className="font-semibold text-lg mt-1">{book.title}</h3>
                        {
                          book.status == "pending" &&
                          <button onClick={() => approveBook(book)} className="w-full mt-4 px-3 py-2 bg-green-900 text-white rounded-md hover:border hover:border-green-900 hover:text-green-900 hover:bg-white transition duration-300">
                            Approve
                          </button>}
                        {
                          book.status == "approved" &&
                          <div className='flex justify-end'>
                            <img src="https://image.similarpng.com/file/similarpng/original-picture/2021/08/Green-check-mark-icon.png" alt="" style={{width:'30px'}}/>
                          </div>
                        }
                      </div>
                    </div>
                  )) :
                  <p>No Data...</p>
              }
            </div>
          )}

          {/* User Section */}
          {userBookStatus && (
            <div className="min-h-screen bg-gray-100 flex justify-center items-center py-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
                {users.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white p-5 rounded-lg shadow hover:shadow-md transition duration-300"
                  >
                    <p className="text-red-600 text-sm mb-3">
                      ID : {item._id}
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gray-200 rounded-full flex justify-center items-center shadow-sm">
                        <img src={item.profile} alt="" style={{borderRadius:'50%'}} />
                      </div>
                      <div>
                        <h3 className="text-blue-600 font-semibold text-lg">{item.username}</h3>
                        <p className="text-orange-500 text-sm">{item.email}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <ToastContainer theme='colored' position='top-center' autoClose={2000} />
      <Footer />
    </>
  )
}

export default AdminBooks

import React, { useContext, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck, faSquarePlus } from '@fortawesome/free-solid-svg-icons'
import EditProfile from '../components/EditProfile'
import { toast, ToastContainer } from 'react-toastify'
import { useEffect } from 'react'
import { addBookAPI, deteteUserBooksAPI, getAllUserBooksAPI, getAllUserBroughtBooksAPI } from '../../services/allAPIs'
import { userProfileUpdateContext } from '../../context/ContextShare'
import { serverURL } from '../../services/serverURL'


const Profile = () => {

  const [sellStatus, setSellStatus] = useState(true)
  const [userBookStatus, setUserBookStatus] = useState(false)
  const [purchaseStatus, setPurchaseStatus] = useState(false)
  const [bookDetails, setBookDetails] = useState({
    title: "",
    author: "",
    noofpages: "",
    imageURL: "",
    price: "",
    dPrice: "",
    Abstract: "",
    publisher: "",
    language: "",
    isbn: "",
    category: "",
    uploadedImages: []
  })
  const [preview, setPreview] = useState("")
  const [previewList, setPreviewList] = useState([])
  const [token, setToken] = useState("")
  const [userDetails, setUserDetails] = useState({})
  const { userProfileStatus } = useContext(userProfileUpdateContext)
  const [userBook, setUserBook] = useState([])
  const [userBookBrought, setUserBookBrought] = useState([])
  const [deleteStatus,setDeleteStatus] = useState({})
  console.log(userBook);
  console.log(userBookBrought);


  // console.log(bookDetails);

  const handleUpload = (e) => {
    // console.log(e.target.files[0]);
    const fileArray = bookDetails.uploadedImages
    fileArray.push(e.target.files[0])
    setBookDetails({ ...bookDetails, uploadedImages: fileArray })
    const url = URL.createObjectURL(e.target.files[0])
    // console.log(url);
    setPreview(url)
    const newArray = previewList
    newArray.push(url)
    setPreviewList(newArray)
  }

  const handleReset = () => {
    setBookDetails({
      title: "",
      author: "",
      noofpages: "",
      imageURL: "",
      price: "",
      dPrice: "",
      Abstract: "",
      publisher: "",
      language: "",
      isbn: "",
      category: "",
      uploadedImages: []
    })
    setPreview("")
    setPreviewList([])
  }

  const handleSubmit = async () => {
    const { title, author, noofpages, imageURL, price, dPrice, Abstract, publisher, language, isbn, category, uploadedImages } = bookDetails
    if (!title || !author || !noofpages || !imageURL || !price || !dPrice || !Abstract || !publisher || !language || !isbn || !category || uploadedImages.length == 0) {
      toast.warning("Please Fill the Fields!!")
    }
    else {
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      const reqBody = new FormData()

      for (let key in bookDetails) {
        if (key != "uploadedImages") {
          reqBody.append(key, bookDetails[key])
        }
        else {
          bookDetails.uploadedImages.forEach((items) => {
            reqBody.append("uploadedImages", items)
          })
        }
      }
      const result = await addBookAPI(reqBody, reqHeader)
      // console.log(result);

      if (result.status == 401) {
        toast.warning(result.response.data)
        handleReset()
      }
      else if (result.status == 200) {
        toast.success("Successfully Added")
        handleReset()
      }
      else {
        toast.warning("Something Wnet Wrong")
        handleReset()
      }
    }
  }

  const getUserBooks = async () => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllUserBooksAPI(reqHeader)
    if (result.status == 200) {
      setUserBook(result.data)
    }
    else {
      toast.warning("Something Went Wrong!")
    }
  }

  const getUserBroughtBooks = async () => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllUserBroughtBooksAPI(reqHeader)
    if (result.status == 200) {
      setUserBookBrought(result.data)
    }
    else {
      toast.warning("Something Went Wrong!")
    }
  }

  const handleDeleteBook = async(id) => {
    const result = await deteteUserBooksAPI(id)
    console.log(result);
    setDeleteStatus(result)
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const token = sessionStorage.getItem("token")
      setToken(token)
      const users = JSON.parse(sessionStorage.getItem("existingUser"))
      setUserDetails(users)
    }
  }, [userProfileStatus])

  useEffect(() => {
    if (userBookStatus) {
      getUserBooks()
    }
    else if (purchaseStatus) {
      getUserBroughtBooks()
    }
  }, [userBookStatus, purchaseStatus,deleteStatus])

  return (
    <>
      <Header />
      <div>
        <div className='relative bg-gray-900' style={{ height: '150px' }}>
          <div className='bg-white inline-block translate-y-1/2 mx-20' style={{ borderRadius: '50%' }}>
            <img className='' src={userDetails.profile == ""
              ? "https://img.freepik.com/premium-vector/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.jpg?semt=ais_hybrid&w=740&q=80"
              : userDetails?.profile?.startsWith("https://lh3.googleusercontent.com")
                ? userDetails.profile
                : `${serverURL}/upload/${userDetails.profile}`} style={{ width: '150px', height: '150px', borderRadius: '50%' }} alt="" />
          </div>
        </div>
        <div className=''>
          <div className='flex justify-between items-center md:mx-20 mx-5 mt-30'>
            <h2 className='text-xl md:text-3xl'>{userDetails.username} <FontAwesomeIcon icon={faCircleCheck} className='text-lg md:text-base text-blue-400 ms-3' /></h2>
            <EditProfile />
          </div>
          <div className='mx-5 md:mx-20 my-10'>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, officiis quam excepturi itaque maxime ratione praesentium sunt quae est dicta dolor at ipsam voluptatibus laboriosam ea vitae aut cupiditate nesciunt!
              Ratione facere laboriosam modi, ipsa dolores dolore numquam expedita magnam nostrum voluptates perferendis possimus aperiam? Explicabo error sint dicta ab sed voluptatum cupiditate tempore expedita architecto iusto. Illo, magnam eaque.
              Fugiat eum nemo velit deleniti sint at atque culpa magnam id officiis accusamus ex omnis ab alias ipsam tempora animi similique architecto, quo quia corrupti voluptatum. Adipisci quam unde ipsam.</p>
          </div>
        </div>
      </div>

      {/* tabs */}
      <div className='flex justify-center items-center my-5'>
        <p onClick={() => { setSellStatus(true); setUserBookStatus(false); setPurchaseStatus(false) }} className={sellStatus ? 'p-4 text-blue-500  border-l border-t border-r border-gray-200 cursor-pointer' : userBookStatus ? 'p-4 text-black border-gray-200 rounded border-b cursor-pointer' : 'p-4 text-black border-gray-200 rounded border-b cursor-pointer'}>Sell Book</p>
        <p onClick={() => { setSellStatus(false); setUserBookStatus(true); setPurchaseStatus(false) }} className={userBookStatus ? 'p-4 text-blue-500  border-l border-t border-r border-gray-200 cursor-pointer' : sellStatus ? 'p-4 text-black border-gray-200 rounded border-b cursor-pointer' : 'p-4 text-black border-gray-200 rounded border-b cursor-pointer'}>Book Status</p>
        <p onClick={() => { setSellStatus(false); setUserBookStatus(false); setPurchaseStatus(true) }} className={purchaseStatus ? 'p-4 text-blue-500  border-l border-t border-r border-gray-200 cursor-pointer' : sellStatus ? 'p-4 text-black border-gray-200 rounded border-b cursor-pointer' : 'p-4 text-black border-gray-200 rounded border-b cursor-pointer'}>Purchase History</p>
      </div>

      {/* content */}

      {sellStatus &&
        <div className='bg-gray-200 p-10 mt-20'>
          <h1 className='text-center text-3xl font-medium'>Book Details</h1>
          <div className='md:grid grid-cols-2 mt-5 w-full'>
            <div className='px-3'>
              <div className='mb-3'>
                <input value={bookDetails.title} onChange={e => setBookDetails({ ...bookDetails, title: e.target.value })} type="text" placeholder='Title' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.author} onChange={e => setBookDetails({ ...bookDetails, author: e.target.value })} type="text" placeholder='Author' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.noofpages} onChange={e => setBookDetails({ ...bookDetails, noofpages: e.target.value })} type="text" placeholder='No.of Pages' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.imageURL} onChange={e => setBookDetails({ ...bookDetails, imageURL: e.target.value })} type="text" placeholder='Image URL' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.price} onChange={e => setBookDetails({ ...bookDetails, price: e.target.value })} type="text" placeholder='Price' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.dPrice} onChange={e => setBookDetails({ ...bookDetails, dPrice: e.target.value })} type="text" placeholder='dPrice' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
              </div>
              <div className='mb-3'>
                <textarea value={bookDetails.Abstract} onChange={e => setBookDetails({ ...bookDetails, Abstract: e.target.value })} rows={5} type="text" placeholder='Abstract' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
              </div>
            </div>
            <div className='px-3'>
              <div className='mb-3'>
                <input value={bookDetails.publisher} onChange={e => setBookDetails({ ...bookDetails, publisher: e.target.value })} type="text" placeholder='Publisher' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.language} onChange={e => setBookDetails({ ...bookDetails, language: e.target.value })} type="text" placeholder='Language' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.isbn} onChange={e => setBookDetails({ ...bookDetails, isbn: e.target.value })} type="text" placeholder='ISBN' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.category} onChange={e => setBookDetails({ ...bookDetails, category: e.target.value })} type="text" placeholder='Category' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
              </div>
              <div className='mb-3 flex justify-center items-center w-full mt-5'>
                {
                  !preview ?
                    <label htmlFor="imageFile">
                      <input type="file" id='imageFile' style={{ display: 'none' }} onChange={e => handleUpload(e)} />
                      <img src="https://static.vecteezy.com/system/resources/thumbnails/004/640/699/small/circle-upload-icon-button-isolated-on-white-background-vector.jpg" alt="No Image" className='cursor-pointer hover:border hover:border-gray-300' style={{ width: '300px' }} />
                    </label>
                    :
                    <img src={preview} alt="No Image" className='cursor-pointer hover:border hover:border-gray-300' style={{ width: '300px' }} />
                }
              </div>
              {
                preview &&
                <div className='flex justify-center items-center'>
                  {
                    previewList?.map((items) => (
                      <img src={items} alt="NO IMAGE" style={{ width: '70px', height: '70px' }} />
                    ))
                  }
                  {
                    previewList.length < 3 &&
                    <label htmlFor="imageFile">
                      <input type="file" id='imageFile' style={{ display: 'none' }} onChange={e => handleUpload(e)} />
                      <FontAwesomeIcon icon={faSquarePlus} className='fa-2x shadow ms-3' />
                    </label>
                  }
                </div>}
            </div>
          </div>
          <div className='flex justify-end'>
            <button onClick={handleReset} className='mx-2 bg-orange-600 text-white py-1 px-2 border border-white hover:border hover:border-orange-600 hover:text-orange-600 hover:bg-white rounded'>Reset</button>
            <button onClick={handleSubmit} className='mx-2 bg-green-600 text-white py-1 px-2 border border-white hover:border hover:border-green-600 hover:text-green-600 hover:bg-white rounded'>Submit</button>
          </div>
        </div>
      }
      {userBookStatus &&
        <div className='p-10 my-20 shadow rounded'>
          {
            userBook?.length > 0 ?
              userBook.map((books, index) => (
                <div className='bg-gray-200 p-4 rounded mt-5'>
                  <div className='md:grid grid-cols-[3fr_1fr] mt-5'>
                    <div>
                      <h1 className='text-2xl'>{books.title}</h1>
                      <h2>{books.author}</h2>
                      <h3 className='text-blue-600'>$ {books.price}</h3>
                      <p>Abstract : {books.Abstract}</p>
                      <div className='flex'>
                        {
                          books.status == "pending" &&
                          <img src="https://psdstamps.com/wp-content/uploads/2022/04/round-pending-stamp-png.png" alt="pending..." style={{ width: '100px', height: '70px' }} />}

                        {
                          books.status == "approved" &&
                          <img src="https://static.vecteezy.com/system/resources/previews/024/382/871/non_2x/approved-sign-symbol-icon-label-stamp-green-round-design-transparent-background-free-png.png" alt="approved" style={{ width: '70px', height: '70px' }} />}
                        {
                          books.status == "sold" &&
                          <img src="https://images.vexels.com/media/users/3/142020/isolated/preview/57c9a9b3b4fdd07cc52898e52d64cea7-sold-red-rounded.png" alt="pending..." style={{ width: '70px', height: '70px' }} />}
                      </div>
                    </div>
                    <div>
                      <img className='w-full' src={books.imageURL} alt="NO IMAGE" style={{}} />
                      <div className='flex justify-end mt-4'>
                        <button onClick={()=>handleDeleteBook(books._id)} className='p-2 rounded bg-red-600 text-white hover:bg-gray-200 hover:text-red-600 hover:border hover:border-red-600'>Delete</button>
                      </div>

                    </div>
                  </div>
                </div>
              ))
              :
              <div className='flex justify-center items-center flex-col'>
                <img src="https://media3.giphy.com/media/v1.Y2lkPTZjMDliOTUyYWJicHY4am82OGR5a3p4a3VybGQyeWc0MTByOXBoMjZwcGQ4dnM4bSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/VfK8uwEgsWawGtsSKO/giphy.gif" alt="no books added yet..." style={{ width: '200px', height: '200px' }} />
                <p className='text-red-600 text-2xl'>No Books Added Yet!!</p>
              </div>
          }
        </div>
      }
      {purchaseStatus &&
        <div className='p-10 my-20 shadow rounded'>
          {
            userBookBrought?.length>0 ?
            userBookBrought.map((books, index) => (
              <div div className='bg-gray-200 p-4 rounded'>
                <div className='md:grid grid-cols-[3fr_1fr]'>
                  <div>
                    <h1 className='text-2xl'>{books.title}</h1>
                    <h2>{books.author}</h2>
                    <h3 className='text-blue-600'>$ {books.price}</h3>
                    <p>Abstract : {books.Abstract}</p>
                  </div>
                  <div>
                    <img className='w-full' src="https://img.freepik.com/free-vector/minimalist-book-cover-template_23-2148899519.jpg?semt=ais_hybrid&w=740&q=80" alt="NO IMAGE" style={{}} />
                    <div className='flex justify-end mt-4'>
                      <button className='p-2 rounded bg-red-600 text-white hover:bg-gray-200 hover:text-red-600 hover:border hover:border-red-600'>Delete</button>
                    </div>

                  </div>
                </div>
              </div>
            ))
            :
            <div className='flex justify-center items-center flex-col'>
              <img src="https://media3.giphy.com/media/v1.Y2lkPTZjMDliOTUyYWJicHY4am82OGR5a3p4a3VybGQyeWc0MTByOXBoMjZwcGQ4dnM4bSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/VfK8uwEgsWawGtsSKO/giphy.gif" alt="no books added yet..." style={{ width: '200px', height: '200px' }} />
              <p className='text-red-600 text-2xl'>No Books Added Yet!!</p>
            </div>
          }
        </div >
      }
      <ToastContainer theme='colored' position='top-center' autoClose={2000} />
      <Footer />
    </>
  )
}

export default Profile
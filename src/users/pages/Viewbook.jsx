import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { useParams } from 'react-router-dom'
import { makePaymentAPI, viewABooksAPI } from '../../services/allAPIs'
import { serverURL } from '../../services/serverURL'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEye, faX } from '@fortawesome/free-solid-svg-icons'
import { loadStripe } from '@stripe/stripe-js';
import { toast, ToastContainer } from 'react-toastify'

const Viewbook = () => {

    const [toggleBook, setToggleBook] = useState(false)
    const [viewBookDetails, setViewBookDetails] = useState({})
    const [token, setToken] = useState("")

    const { id } = useParams()
    console.log(id);

    const viewABook = async (id) => {
        const result = await viewABooksAPI(id)
        console.log(result);
        if (result.status == 200) {
            setViewBookDetails(result.data)
        }

    }

    const makePayment = async () => {
        console.log(viewBookDetails);
        const stripe = await loadStripe('pk_test_51SeWyRLompxKpQzcJO9bcEh6yR4oMBt7s3i1lI0XB8mLNF6zbbAYg9zd37eViqGBSTxYXHF7p0mdPbPP0lBPuEMh006lFAIAaA');
        const reqBody = {
            bookDetails: viewBookDetails
        }
        const reqHeader = {
            "Authorization": `Bearer ${token}`
        }
        const result = await makePaymentAPI(reqBody,reqHeader)
        console.log(result);
        const checkOutUrl = result?.data?.url
        if(checkOutUrl){
            window.location.href = checkOutUrl
        }
        else{
            toast.error("Something Went Wrong!!!")
        }
    }

    useEffect(() => {
        if (sessionStorage.getItem("token")) {
            const token = sessionStorage.getItem("token")
            setToken(token)
        }
        viewABook(id)
    }, [])



    return (
        <>
            <Header />
            <div className='md:px-20 pt-10 min-h-screen'>
                <div className='shadow grid md:grid-cols-4'>
                    <div className='p-5'>
                        <img src={viewBookDetails.imageURL} alt="" />
                    </div>
                    <div className='md:col-span-3 relative'>
                        <div className='text-center'>
                            <h2 className='font-bold text-2xl'>{viewBookDetails.title}</h2>
                            <h2 className='text-xl text-blue-300'>{viewBookDetails.author}</h2>
                        </div>
                        <div className='grid md:grid-cols-3 mt-5'>
                            <div>
                                <p>Publisher : {viewBookDetails.publisher}</p>
                                <p>Seller Mail : {viewBookDetails.userMail}</p>
                                <p className='mt-10'>{viewBookDetails.Abstract}</p>
                            </div>
                            <div>
                                <p>Language : {viewBookDetails.language}</p>
                                <p>Real Price : {viewBookDetails.price}</p>
                            </div>
                            <div>
                                <p>No. of Pages : {viewBookDetails.noofpages}</p>
                                <p>ISBN : {viewBookDetails.isbn}</p>
                            </div>
                            <div className='col-span-3 md:p-10 md:absolute right-0 bottom-0'>
                                <button className='py-1 px-2 bg-blue-400 rounded text-white me-3'>Back</button>
                                <button onClick={makePayment} className='py-1 px-2 bg-green-400 rounded text-white'>Buy ${viewBookDetails.dPrice}</button>
                            </div>
                            <div className='col-span-3 md:p-10 md:absolute right-0 top-0'>
                                <button onClick={() => setToggleBook(true)}><FontAwesomeIcon icon={faEye} /></button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {
                toggleBook &&
                <div className='fixed inset-0 bg-black/60 h-screen flex justify-center items-center'>
                    <div className='grid grid-cols-6'>
                        <div></div>
                        <div className='col-span-4'>
                            <div className='bg-gray-900 py-3 px-5 rounded-t-xl text-white flex justify-between items-center'><h2>Book Photos</h2><button onClick={() => setToggleBook(false)}><FontAwesomeIcon icon={faX} /></button></div>
                            <div className='bg-white rounded-b-xl h-[520px] overflow-auto'>
                                <p className='text-blue-400 px-5'>Camera Click of the Book in hand of seller</p>
                                <div className='grid grid-cols-2 p-5'>
                                    {
                                        viewBookDetails?.uploadedImg?.map((items) => (
                                            <img src={`${serverURL}/upload/${items}`} alt="No Image" style={{ width: '350px' }} />
                                        ))
                                    }
                                </div>
                            </div>
                        </div>
                        <div></div>
                    </div>
                </div>}
            <Footer />
            <ToastContainer theme='colored' position='top-center' autoClose={2000} />
        </>
    )
}

export default Viewbook
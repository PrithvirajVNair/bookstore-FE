import React, { useContext } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { Link, useNavigate } from 'react-router-dom'
import { getHomeBooksAPI } from '../../services/allAPIs'
import { useEffect } from 'react'
import { useState } from 'react'
import { searchKeyContext } from '../../context/ContextShare'
import { toast, ToastContainer } from 'react-toastify'

const Home = () => {

    const [homeBook, setHomeBook] = useState([])
    const { searchKey, setSearchKey } = useContext(searchKeyContext)
    const navigate = useNavigate()

    const getHomeBooks = async () => {
        const result = await getHomeBooksAPI()
        console.log(result.data);
        if (result.status == 200) {
            setHomeBook(result.data)
        }
    }

    const searchBook = () => {
        const token = sessionStorage.getItem("token")
        if (searchKey == "") {
            toast.info("Please Enter Title of a Book")
        }
        else if (!token) {
            toast.info("Please Login!!!")
            setTimeout(() => {
                navigate('/login')
            }, 2500)
        }
        else if (searchKey && token) {
            navigate('/all-books')
        }
        else {
            toast.error("Something Went Wrong")
        }
    }

    useEffect(() => {
        setSearchKey("")
        getHomeBooks()
    }, [])


    return (
        <>
            <Header />
            <header className='flex justify-center items-center'>
                <div id='main' className='flex justify-center items-center'>
                    <div className='md:grid grid-cols-3'>
                        <div></div>
                        <div className='text-white flex justify-center items-center flex-col'>
                            <h1 className='text-5xl'>Wonderful Grits</h1>
                            <p>Give your family and friends a book</p>
                            <div className='flex'>
                                <input onChange={e => setSearchKey(e.target.value)} type="text" placeholder='Search Books Title' className='bg-white text-black rounded-xl placeholder-gray-500 p-2' />
                                <FontAwesomeIcon icon={faMagnifyingGlass} className='text-blue-600' style={{ marginTop: '11px', marginLeft: '-30px' }} onClick={searchBook} />
                            </div>
                        </div>
                        <div></div>
                    </div>
                </div>
            </header>

            {/* new arrivals */}

            <section className='flex justify-center items-center flex-col md:p-10 md:px-40 p-5' >
                <h2>NEW ARRIVALS</h2>
                <h4>Explore Our Latset Collections</h4>

                <div className='md:grid grid-cols-4 w-full mt-5'>
                    {
                        homeBook?.length > 0 ?
                            homeBook?.map((books) => (
                                <div className='p-3'>
                                    <img src={books?.imageURL} alt="no Image" style={{ width: '100%', height: '300px' }} />
                                    <div className='flex flex-col justify-center items-center mt-3'>
                                        <p>{books?.author}</p>
                                        <h3>{books?.title}</h3>
                                        <p>{books?.price}</p>
                                    </div>
                                </div>
                            ))
                            :
                            <p>Loading...</p>
                    }

                </div>

                <div className='flex justify-center items-center my-5'>
                    <Link to={'/all-books'}><button className='px-3 py-2 bg-blue-900 text-white hover:border hover:border-blue-900 hover:bg-white hover:text-blue-900'>Explore More</button></Link>
                </div>
            </section>

            {/* author */}

            <section className='flex justify-center items-center flex-col md:p-10 md:px-40 p-5'>
                <div className='grid md:grid-cols-2 w-full'>
                    <div>
                        <div className='flex justify-center items-center flex-col'>
                            <h4>Featured Authors</h4>
                            <h3>Captivates with Every word</h3>
                        </div>
                        <p className='mt-6 text-justify'>
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Modi, accusantium laudantium. Reiciendis, sapiente dicta consectetur distinctio modi impedit quae, voluptate laboriosam minus similique voluptatum, assumenda animi dolorem autem possimus odit.
                            Ipsa vitae repellendus velit natus odio, necessitatibus laborum magnam fuga in consectetur explicabo expedita nam asperiores eaque voluptates blanditiis ullam sint, id ab quam itaque enim? Fuga dolor architecto fugiat?
                        </p>
                        <p className='mt-6 text-justify'>
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Modi, accusantium laudantium. Reiciendis, sapiente dicta consectetur distinctio modi impedit quae, voluptate laboriosam minus similique voluptatum, assumenda animi dolorem autem possimus odit.
                            Ipsa vitae repellendus velit natus odio, necessitatibus laborum magnam fuga in consectetur explicabo expedita nam asperiores eaque voluptates blanditiis ullam sint, id ab quam itaque enim? Fuga dolor architecto fugiat?
                        </p>
                    </div>
                    <div className='px-10 pt-8'>
                        <img src="https://media.istockphoto.com/id/1289220781/photo/portrait-of-happy-smiling-woman-at-desk.jpg?s=612x612&w=0&k=20&c=FtC05luuxRpiKRj5F84e2CiPf0h_ZuX6o7o5JwlNaJM=" alt="no image" className='w-full' />
                    </div>

                </div>
            </section>

            {/* testimonies */}

            <div className='flex justify-center items-center flex-col md:p-10 md:px-40 p-5'>
                <h3>TESTIMONIES</h3>
                <h3>See What Others Are Saying</h3>

                <img src="https://in-cyprus.philenews.com/wp-content/uploads/2024/10/Alex-Michaelides-scaled.jpg" alt="no image" style={{ height: '150px', width: '150px', borderRadius: '50%' }} className='mt-5' />
                <h6 className='mt-6'>Alex</h6>
                <p className='mt-6'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Numquam excepturi placeat temporibus veniam officiis, sint vitae provident nam, beatae dolore, veritatis quae. Dignissimos iste at doloremque id suscipit enim earum.</p>
            </div>
            <ToastContainer theme='colored' position='top-center' autoClose={2000} />
            <Footer />
        </>
    )
}

export default Home
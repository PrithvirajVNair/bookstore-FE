import React, { useContext, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { getAllBooksAPI } from '../../services/allAPIs'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { searchKeyContext } from '../../context/ContextShare'

const AllBooks = () => {

    const [status, setStatus] = useState(false)
    const [allBooks, setAllBooks] = useState([])
    const [allTempBooks, setTempAllBooks] = useState([])
    const [token, setToken] = useState("")
    const {searchKey,setSearchKey} = useContext(searchKeyContext)
    console.log(searchKey)
    const getAllBooks = async (searchKey,token) => {
        const reqHeader = {
            "Authorization": `Bearer ${token}`
        }
        const result = await getAllBooksAPI(searchKey,reqHeader)
        console.log(result.data);

        setAllBooks(result.data)
        setTempAllBooks(result.data)

    }
    console.log(allBooks);

    const filter = (data) => {
        console.log(data);
        if (data == 'allbooks') {
            setAllBooks(allTempBooks)
        }
        else {
            setAllBooks(allTempBooks.filter((items) => items.category.toLowerCase() == data.toLowerCase()))
        }
    }
    // console.log(allTempBooks);
    

    useEffect(() => {
        if (sessionStorage.getItem("token")) {
            const tok = sessionStorage.getItem("token")
            setToken(tok)
            getAllBooks(searchKey,tok)
        }
    }, [searchKey])

    return (
        <>
            <Header />
            {
                token ?
                    <>
                        <div className='flex justify-center items-center flex-col'>
                            <h1 className='mt-5 text-3xl font-medium'>Collections</h1>
                            <div className='flex my-8 w-full justify-center items-center'>
                                <input value={searchKey} onChange={e=>setSearchKey(e.target.value)} className='border border-gray-200 placeholder-gray-200 p-2 w-1/4 me-2' placeholder='Search by Title' type="text" />
                                <button className='bg-blue-900 text-white py-2 px-3 shadow hover:border hover:border-blue-900 hover:text-blue-900 hover:bg-white'>Search</button>
                            </div>
                        </div>

                        <div className='md:grid grid-cols-[1fr_4fr] md:p-5'>
                            <div>
                                <div className='flex mt-3 justify-between'>
                                    <h1 className='text-2xl font-medium'>Filter</h1>
                                    <span onClick={() => setStatus(!status)} className='md:hidden'><FontAwesomeIcon icon={faBars} /></span>
                                </div>
                                <div className={status ? 'md:block' : 'md:block hidden'}>
                                    <div onClick={() => filter("allbooks")}>
                                        <input type="radio" id='allbooks' name='filter' />
                                        <label htmlFor="allbooks" className='ms-3'>All Books</label>
                                    </div>
                                    <div onClick={() => filter("Literary")}>
                                        <input type="radio" id='Literary' name='filter' />
                                        <label htmlFor="Literary" className='ms-3'>Literary</label>
                                    </div>
                                    <div onClick={() => filter("Noval")}>
                                        <input type="radio" id='Noval' name='filter' />
                                        <label htmlFor="Noval" className='ms-3'>Noval</label>
                                    </div>
                                    <div onClick={() => filter("Detective")}>
                                        <input type="radio" id='Detective' name='filter' />
                                        <label htmlFor="Detective" className='ms-3'>Detective</label>
                                    </div>
                                    <div onClick={() => filter("Autobiography")}>
                                        <input type="radio" id='Autobiography' name='filter' />
                                        <label htmlFor="Autobiography" className='ms-3'>Autobiography</label>
                                    </div>
                                </div>
                            </div>
                            <div className='md:grid grid-cols-4 w-full mt-5'>
                                {
                                    allBooks?.length > 0 ?
                                        allBooks.map((books) => (
                                            <div className='p-3' hidden={books?.status == "pending" || books?.status == "sold"}>
                                                <img src={books.imageURL} alt="" style={{ width: '100%', height: '300px' }} />
                                                <div className='flex flex-col justify-center items-center mt-3'>
                                                    <p>{books.author}</p>
                                                    <h3>{books.title}</h3>
                                                    <Link to={`/view-books/${books?._id}`}><button className='w-full mt-3 px-3 py-2 bg-blue-900 text-white hover:border hover:border-blue-900 hover:text-blue-900 hover:bg-white'>View More</button></Link>
                                                </div>
                                            </div>
                                        ))
                                        :
                                        <p className='text-2xl text-red-400 text-center col-span-3'>No Books Added</p>
                                }
                            </div>
                        </div>
                    </>
                    :
                    <div className='flex flex-col justify-center items-center h-100'>
                        <img src="https://cdn.dribbble.com/userupload/22975973/file/original-31a97aa6590226a507c0e5d66a45a9ea.gif" alt="" style={{ width: '300px' }} />
                        <p className='text-red-400'>Please <a href='/login' className='text-indigo-600 underline'>Login</a> to explore</p>
                    </div>}
            <Footer />
        </>
    )
}

export default AllBooks
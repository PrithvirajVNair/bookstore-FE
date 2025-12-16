import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowUpRightFromSquare, faLocationDot, faXmark } from '@fortawesome/free-solid-svg-icons'

const Careers = () => {

    const [modal, setModal] = useState(false)

    return (
        <>
            <Header />
            <div className=''>
                <div className='text-center px-5 md:px-40'>
                    <h3 className='text-3xl my-8'>Careers</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, repudiandae modi! Modi quaerat consequatur, similique ipsum repellendus saepe, quasi rerum suscipit, possimus alias exercitationem? Odio vero quos rem quod animi! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Placeat praesentium aut reiciendis odit ipsum eum consequatur nesciunt impedit, quae veniam alias laboriosam voluptates delectus harum unde illo non dolorem molestiae!</p>
                </div>
                <p className='px-5 md:px-20 py-10 md:text-2xl'>Current Openings</p>
                <div className='md:grid grid-cols-3 p-5 md:p-10'>
                    <div></div>
                    <div className='flex'>
                        <input className='border w-full p-2' placeholder='Job Title' type="text" />
                        <button className=' bg-green-600 p-2 text-white  hover:border hover:border-green-600 hover:bg-white hover:text-green-600'>Search</button>
                    </div>
                    <div></div>
                </div>
                <div className='md:grid grid-cols-6 md:my-10 my-3'>
                    <div></div>
                    <div className='col-span-4'>
                        <div className='w-full border grid grid-cols-7'>
                            <div className='md:col-span-6 col-span-5'>
                                <h5 className='pt-3 px-5'>IT Head</h5>
                                <div className='px-5'><div className='border md:w-210'></div></div>
                                <div className='px-5'>
                                    <p className='py-2'><FontAwesomeIcon icon={faLocationDot} className='text-blue-500' /> Kochi</p>
                                    <p className='py-2'>Job Type : Full Time</p>
                                    <p className='py-2'>Salary : 20000</p>
                                    <p className='py-2'>Qualification : Any Degree</p>
                                    <p className='py-2'>Experience : 2</p>
                                    <p className='py-2'>Description : IT Head.....</p>
                                </div>
                            </div>
                            <div className='md:col-span-1 col-span-2'>
                                <button onClick={() => setModal(!modal)} className='text-xs md:text-base bg-green-600 p-2 text-white my-3 md:ms-10 rounded hover:border hover:border-green-600 hover:bg-white hover:text-green-600'>Apply <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></button>
                            </div>
                        </div>
                    </div>
                    <div></div>
                </div>
                <div className='md:grid grid-cols-6 md:my-10 my-3'>
                    <div></div>
                    <div className='col-span-4'>
                        <div className='w-full border grid grid-cols-7'>
                            <div className='md:col-span-6 col-span-5'>
                                <h5 className='pt-3 px-5'>IT Head</h5>
                                <div className='px-5'><div className='border md:w-210'></div></div>
                                <div className='px-5'>
                                    <p className='py-2'><FontAwesomeIcon icon={faLocationDot} className='text-blue-500' /> Kochi</p>
                                    <p className='py-2'>Job Type : Full Time</p>
                                    <p className='py-2'>Salary : 20000</p>
                                    <p className='py-2'>Qualification : Any Degree</p>
                                    <p className='py-2'>Experience : 2</p>
                                    <p className='py-2'>Description : IT Head.....</p>
                                </div>
                            </div>
                            <div className='md:col-span-1 col-span-2'>
                                <button onClick={()=>setModal(!modal)}  className='text-xs md:text-base bg-green-600 p-2 text-white my-3 md:ms-10 rounded hover:border hover:border-green-600 hover:bg-white hover:text-green-600'>Apply <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></button>
                            </div>
                        </div>
                    </div>
                    <div></div>
                </div>
                <div className='md:grid grid-cols-6 md:my-10 my-3'>
                    <div></div>
                    <div className='col-span-4'>
                        <div className='w-full border grid grid-cols-7'>
                            <div className='md:col-span-6 col-span-5'>
                                <h5 className='pt-3 px-5'>IT Head</h5>
                                <div className='px-5'><div className='border md:w-210'></div></div>
                                <div className='px-5'>
                                    <p className='py-2'><FontAwesomeIcon icon={faLocationDot} className='text-blue-500' /> Kochi</p>
                                    <p className='py-2'>Job Type : Full Time</p>
                                    <p className='py-2'>Salary : 20000</p>
                                    <p className='py-2'>Qualification : Any Degree</p>
                                    <p className='py-2'>Experience : 2</p>
                                    <p className='py-2'>Description : IT Head.....</p>
                                </div>
                            </div>
                            <div className='md:col-span-1 col-span-2'>
                                <button onClick={()=>setModal(!modal)}  className='text-xs md:text-base bg-green-600 p-2 text-white my-3 md:ms-10 rounded hover:border hover:border-green-600 hover:bg-white hover:text-green-600'>Apply <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></button>
                            </div>
                        </div>
                    </div>
                    <div></div>
                </div>
            </div>
            {/* ✅ Modal */}
            {
                modal &&
                <div className='inset-0 bg-black/90 fixed'>
                    <div className='md:grid grid-cols-3 h-screen place-items-center'>
                        <div></div>
                        <div className='w-full mt-10'>
                            <div className='rounded-t-xl bg-gray-900 text-white flex justify-between'>
                                <h2 className='px-5 py-3 text-2xl'>Application Form</h2>
                                <button onClick={()=>setModal(!modal)} className='hover:text-red-500'><FontAwesomeIcon icon={faXmark} className='p-3 pe-5 text-3xl' /></button>
                            </div>
                            <div className='bg-white p-5'>
                                <div className='grid grid-cols-2'>
                                    <input type="text" className='border p-2 placeholder-gray-600 border-gray-600 m-2' placeholder='Full Name' />
                                    <input type="text" className='border p-2 placeholder-gray-600 border-gray-600 m-2' placeholder='Qualification' />
                                    <input type="text" className='border p-2 placeholder-gray-600 border-gray-600 m-2' placeholder='Email Id' />
                                    <input type="text" className='border p-2 placeholder-gray-600 border-gray-600 m-2' placeholder='Phone' />
                                </div>
                                <div className='p-2'>
                                    <textarea className='w-full border border-gray-600 placeholder-gray-600 p-2' placeholder='Cover Letter' name="" id=""></textarea>
                                </div>
                                    <div className='p-2 text-gray-600'>
                                        <h4>Resume</h4>
                                        <input className='border w-full rounded file:bg-gray-600 file:p-2 file:text-white' type="file" />
                                    </div>
                            </div>
                            <div className='py-2 bg-gray-400 flex justify-end items-center px-2 rounded-b-xl'>
                                <div>
                                    <button className='mx-2 bg-orange-600 text-white py-1 px-2 hover:border hover:border-orange-600 hover:text-orange-600 hover:bg-white rounded'>Reset</button>
                                    <button className='mx-2 bg-green-600 text-white py-1 px-2 hover:border hover:border-green-600 hover:text-green-600 hover:bg-white rounded'>Submit</button>
                                </div>
                            </div>
                        </div>
                        <div></div>
                    </div>
                </div>}
            <Footer />
        </>
    )
}

export default Careers
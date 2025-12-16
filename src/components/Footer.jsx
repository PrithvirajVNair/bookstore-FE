import React from 'react'
import { faFacebookF, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

const Footer = () => {
  return (
    <>
      <div className='grid-cols-3 grid md:grid-cols-5 bg-gray-900 text-white p-2 md:p-5'>
        <div className='md:col-span-2 p-2 md:p-5 text-sm md:text-base'>
          <h4 className='text-sm md:text-xl font-bold mb-3'>ABOUT US</h4>
          <p className='text-xs md:text-base'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum esse neque expedita illo non. Earum sit incidunt aliquid possimus dolore nemo eligendi quia eos voluptate aspernatur! Ipsa, voluptas culpa. Distinctio.</p>
        </div>
        <div className='p-2 md:p-5'>
          <h4 className='text-sm md:text-xl font-bold mb-3'>NEWSLETTER</h4>
          <p className='text-xs md:text-base'>Stay Updated with our latest trends</p>
          <div className='md:flex items-center'>
            <input className='bg-white text-black p-1 w-20 md:w-full' type="text" placeholder='Email ID' />
            <FontAwesomeIcon icon={faArrowRight} className='bg-yellow-300 p-2'/>
          </div>
        </div>
        <div className='p-2 md:p-5'>
          <h4 className='text-sm md:text-xl font-bold mb-3'>FOLLOW US</h4>
          <p className='text-xs md:text-base'>Let us be social</p>
          <FontAwesomeIcon icon={faInstagram} className='me-1 md:me-3' />
          <FontAwesomeIcon icon={faTwitter} className='me-1 md:me-3' />
          <FontAwesomeIcon icon={faFacebookF} className='me-1 md:me-3' />
        </div>
        <div></div>
      </div>
      <div className='bg-black w-full text-center text-white'>
          <p className='p-2 text-sm md:text-base'>Copyright &copy;. All Right Reserved | This Website is made with 🩵 by Prithviraj V Nair</p>
      </div>
    </>
  )
}

export default Footer
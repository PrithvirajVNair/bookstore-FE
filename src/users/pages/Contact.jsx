import React from 'react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMapPin } from '@fortawesome/free-solid-svg-icons'
import { faPhone } from '@fortawesome/free-solid-svg-icons'
import { faBook } from '@fortawesome/free-solid-svg-icons'
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons'
import Header from '../components/Header'
import Footer from '../../components/Footer'

const Contact = () => {
  return (
    <>
    <Header/>
    <div className="px-10 py-10">
  <h2 className="text-2xl font-semibold text-center mb-4">Contacts</h2>
  <p className="text-center mb-10 text-gray-600 max-w-4xl mx-auto">
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse ratione, officia delectus consequuntur, dicta libero magni omnis architecto voluptas culpa praesentium ipsum assumenda quae dolor, nihil rerum fugit expedita corrupti. Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio maiores fuga, modi vel accusantium magnam ex, ratione aliquam eius odit consequuntur earum, itaque nulla labore veritatis quis aut atque!
  </p>

  {/* Contact Info Icons */}
  <div className="flex flex-wrap justify-center gap-10 mb-10 text-center">
    <div className="flex flex-col items-center max-w-xs">
      <div className="text-3xl mb-2"><FontAwesomeIcon icon={faMapPin} /></div>
      <p className="text-gray-700">
        123 Main Street, Apt 4B,<br />
        Anytown, CA 91234
      </p>
    </div>

    <div className="flex flex-col items-center max-w-xs">
      <div className="text-3xl mb-2"><FontAwesomeIcon icon={faPhone} /></div>
      <p className="text-gray-700">+91 9874561230</p>
    </div>

    <div className="flex flex-col items-center max-w-xs">
      <div className="text-3xl mb-2"><FontAwesomeIcon icon={faBook} /></div>
      <p className="text-gray-700">Bookstore@gmail.com</p>
    </div>
  </div>

  {/* Contact Form + Map */}
  <div className="flex flex-col lg:flex-row justify-center gap-10">
    {/* Form */}
    <div className="bg-gray-100 p-6 rounded w-full max-w-md">
      <h4 className="text-center font-semibold mb-4">Send me Message</h4>
      <form className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Name"
          className="border border-gray-300 rounded px-3 py-2 w-full"
        />
        <input
          type="email"
          placeholder="Email ID"
          className="border border-gray-300 rounded px-3 py-2 w-full"
        />
        <textarea
          rows="4"
          placeholder="Message"
          className="border border-gray-300 rounded px-3 py-2 w-full"
        ></textarea>
        <button
          type="submit"
          className="bg-gray-800 text-white py-2 rounded flex justify-center items-center gap-2"
        >
          Send <FontAwesomeIcon icon={faPaperPlane} />
        </button>
      </form>
    </div>

    {/* Map */}
    <div className="w-full max-w-md">
      <iframe
        src="https://www.google.com/maps?q=Kakkanad,Kerala&output=embed"
        width="100%"
        height="300"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
      ></iframe>
    </div>
  </div>
</div>
<Footer/>
    </>
  )
}

export default Contact
import React from 'react'
import PreloaderGIF from '../assets/1473.gif'

const Preloader = () => {
  return (
    <div className='flex justify-center items-center h-screen'>
      <img src={PreloaderGIF} alt="" />
    </div>
  )
}

export default Preloader
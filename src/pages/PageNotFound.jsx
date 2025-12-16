import React from 'react'
import { Link } from 'react-router-dom'

const PageNotFound = () => {
  return (
    <div>
      <div className='flex justify-center items-center h-screen flex-col px-10'>
        <img src="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExZGF0ZHJwdWk4djlsd3BjMWVvNzV5aWRvdTB0ZTIwYndpZ2FvYmVvbyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/UoeaPqYrimha6rdTFV/giphy.gif" alt="" />
        <p className='pt-5'>Oh No!</p>
        <h1 className='text-4xl'>Look Like You're Lost</h1>
        <p>The page you are looking for is not available</p>
        <Link to={'/'}><button className='bg-blue-600 text-white rounded p-1 mt-5' >Back Home</button></Link>
      </div>
    </div>
  )
}

export default PageNotFound
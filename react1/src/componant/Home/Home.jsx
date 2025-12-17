import React, { useEffect } from 'react'
import img1 from'../../assets/images/avataaars.svg'
export default function Home() {
 useEffect(()=>{
document.title='Home'
  },[])

  return (

    <div className=' container-fluid bg-primary-subtle'>
    <div className='text-center bg-primary-subtle p-1 w-75  mx-auto'>
      <img src={img1} alt="" className='w-25' />
      <h3>START FRAMEWORK</h3>
      <div className=' bg-primary-subtle  mx-auto w-25 d-flex justify-content-center align-items-center '>
  <p className='line w-25 bg-info '></p>
  <p className="fa-solid fa-star"></p>
    <p className='line w-25 bg-info '></p>

</div>
<p>Graphic Artist - Web Designer - Illustrator</p>
    </div>
    </div>
  )
}

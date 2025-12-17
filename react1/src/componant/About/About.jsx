import React, { useEffect } from 'react'

export default function About() {
  useEffect(()=>{
document.title='About'
  },[])
  return (
    <div className=' bg-primary-subtle text-center p-5 overflow-hidden'>
      <h3 className='my-4'>  ABOUT COMPONENT</h3>
<div className=' mx-auto w-25 d-flex justify-content-center align-items-center '>
  <p className='line w-25 bg-info '></p>
  <p className="fa-solid fa-star text-light"></p>
    <p className='line w-25 bg-info '></p>

</div>
<div className='w-75 mx-auto'>
<div className='row my-2 p-4 '>
  <div className='col-md-6'>
    <div>
      <p>
        Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization
      </p>
    </div>
  </div>
  <div className='col-md-6'>
    <div>
      <p>
        Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization
      </p>
    </div>
  </div>
</div>
</div>

    </div>
  )
}

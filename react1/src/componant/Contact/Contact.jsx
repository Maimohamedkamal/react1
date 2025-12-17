import React, { useEffect } from 'react'

export default function Contact() {

   useEffect(()=>{
document.title='Contact'
  },[])
  return (
    <div className=' bg-primary-subtle p-4 text-center'>
    <div className='w-50 mx-auto'>
      <p className=' fw-bold fs-3'> CONTACT SECTION</p>
            <div className=' bg-primary-subtle  mx-auto w-25 d-flex justify-content-center align-items-center '>
  <p className='line w-50 bg-info '></p>
  <p className="fa-solid fa-star text-light"></p>
    <p className='line w-50 bg-info '></p>

</div>
      <div className="form-floating mb-2  ">
  <input type="text" className=" bg-primary-subtle form-control border-0  border-light border-bottom" id="floatingInput" placeholder="name@example.com"/>
  <label for="floatingInput">userName</label>
</div>
<div className="form-floating mb-2  ">
  <input type="number" className="bg-primary-subtle form-control border-0 border-light border-bottom" id="floatingPassword" placeholder="Password"/>
  <label for="floatingPassword">userAge</label>
</div>
<div className="form-floating mb-2  ">
  <input type='email' className="bg-primary-subtle form-control border-0 border-light border-bottom" id="floatingPassword" placeholder="Password"/>
  <label for="floatingPassword">userEmail</label>
</div>
<div className="form-floating mb-2  ">
  <input type="password" className="bg-primary-subtle form-control border-0 border-light border-bottom" id="floatingPassword" placeholder="Password"/>
  <label for="floatingPassword">userPassword</label>
</div>
<button className='btn btn-info w-50' type='submit'>send Message</button>
    </div>
    </div>
  )
}

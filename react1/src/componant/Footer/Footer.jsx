import React from 'react'

export default function Footer() {
  return (
    <div className=' container-fluid bg-info p-3  text-center'>
        <div className='row p-4'>
            <div className='col-md-4'>
                <div>
                    <p className='fw-bold'>LOCATION</p>
                    <p>2215 John Daniel Drive</p>
                    <p>Clark, MO 65243</p>
                </div>
            </div>
            <div className='col-md-4'>
                <div>
                    <p className='fw-bold'>AROUND THE WEB</p>
                    <div className=' w-50 p-1 mx-auto d-flex justify-content-between'>
                     <i className="fa-brands fa-facebook d-flex justify-content-center align-items-center"></i>
                     <i className="fa-brands fa-twitter  d-flex justify-content-center align-items-center"></i>
                     <i className="fa-brands fa-linkedin-in  d-flex justify-content-center align-items-center"></i>
                     <i className="fa-solid fa-globe  d-flex justify-content-center align-items-center"></i>
                    </div>
                   
                </div>
            </div>
            <div className='col-md-4'>
                <div>
                    <p className='fw-bold'>ABOUT FREELANCER</p>
                    <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
                </div>
            </div>
        </div>
    </div>
  )
}

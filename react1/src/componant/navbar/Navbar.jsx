import React from 'react'
import { NavLink,Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div className='bg-info '>
      

    <nav className="navbar navbar-expand-lg bg-info w-75 mx-auto">
  <div className="container-fluid p-1">
    <Link className="navbar-brand fs-4 fw-medium" to="home"> START FRAMEWORK</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarScroll" aria-controls="navbarScroll" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarScroll">
      <ul className="navbar-nav ms-auto my-2 my-lg-0 navbar-nav-scroll fw-bold" >
        <li className="nav-item mx-3">
          <NavLink className="nav-link " aria-current="page" to="about">ABOUT</NavLink>
        </li>
        <li className="nav-item mx-3">
          <NavLink className="nav-link" to="portfolio"> PORTFOLIO </NavLink>
        </li>
        <li className="nav-item mx-3">
          <NavLink className="nav-link" to="contact">CONTACT</NavLink>
        </li>
        </ul>
     
    </div>
  </div>
</nav>
    </div>
  )
}

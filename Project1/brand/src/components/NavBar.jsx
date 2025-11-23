import React from 'react'
import logo from '../assets/Gemini_Generated_Image_5hiay35hiay35hia.png'

const NavBar = () => {
  return (
    <nav>
      <div className="nav-inner container">
        <div className="logo">
          <img src={logo} alt="logo" className="logo-img" />
        </div>
        <div className="nav-links">
          <ul>
            <li>Menu</li>
            <li>Location</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>
        <button className = "login-btn">Login</button>
      </div>
    </nav>
  )
}

export default NavBar
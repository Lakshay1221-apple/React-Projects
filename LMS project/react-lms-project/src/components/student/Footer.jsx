import React from 'react'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <footer className = "bg-gray-900 px-36 text-left w-full mt-10">
    <div className = "flex flex-row items-start px-0 justify center gap-32 py-10 border-b border-white/30">
      <div className = "flex  flex-col items-start items-center w-full">
        <img src = {assets.logo_dark} alt = "Logo"/>
        <p className = "mt-6 text-center text-left text-sm text-white/80">Lorem ipsum dolor sit amet 
        consectetur adipisicing elit. Quam culpa placeat ab voluptates excepturi nobis!</p>
      </div>
      <div className = "flex flex-col items-start items-center w-full">
        <h2 className = "font-semibold text-white mb-5">Company</h2>
        <ul className = "flex flex-col w-full justify-between text-sm text-white/80 space-y-2">
          <li><a href = "#">Home</a></li>   
          <li><a href = "#">About Us</a></li>  
          <li><a href = "#">Contact Us</a></li>  
          <li><a href = "#">Privacy Policy</a></li> 
        </ul>
      </div>
      <div className = "flex flex-col items-start w-full">
        <h2 className = "font-semibold text-white mb-5">Subscribe to our newsletter.</h2>
        <p className = "text-sm text-white/80">The latest news, articles, and resources, sent to your inbox weekly.</p>
        <div className = "flex items-center gap-2 pt-4">
          <input type = "text"  placeholder = "Enter your email" className = "border border-gray-500/30 bg-gray-800 text-gray-500 placeholder-gray-500 outline-none w-64 h-9 rounded px-2 text-sm"/>
          <button className = 'bg-blue-600 w-24 h-9 text-whote rounded'>
          Subscribe</button>
        </div>
      </div> 
    </div>
    <p className = "py-4 text-center text-sm text-white/60">
     Copyright 2025 &copy; <span className="font-medium text-white/80">Edemy</span>. All Right Reserved.  </p>
    </footer>
  )
}

export default Footer


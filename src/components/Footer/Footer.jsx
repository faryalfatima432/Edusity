import React from 'react'
import './Footer.css'
const Footer = () => {
  return (
    <div className='container-fluid foot m-2 d-flex justify-content-between align-items-center border-top border-1 border-primary  pt-4 px-5' >
      <p>© 2025 Educity. All right reserved.</p>
      <ul className='list-unstyled d-flex gap-4'>
        <li>Privacy Policy</li>
        <li>Terms of Service</li>
        <li>Contact</li>
        
      </ul>
    </div>
  )
}

export default Footer

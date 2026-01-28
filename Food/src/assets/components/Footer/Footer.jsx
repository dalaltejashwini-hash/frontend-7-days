import React from 'react'
import "./footer.css"

const Footer = () => {
  return (
    <div className='footer-style'>
      <div className='card1'>
          <img className='img' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtD2Jc1ui4SU7mhpHA8NWlVW_4JdZecdQW3A&s" alt="logo"  />
        <p>@ 2026 Swiggy Limited</p>
      </div>
        <div>
       <ol className='card'>
        <h1>Company</h1>
       <p>About Us</p>
       <p>Swiggy Corporate</p>
       <p>Careers</p>
       <p>Team</p>
       <p>Swiggy One</p>
       <p>Minis</p>
       <p>Pyng</p>
       </ol>
       </div>
       <div>
        <ol className='card'>
            <h1>Contact us</h1>
            <p>Help & Support</p>
            <p>Partner with Us</p>
            <p>Ride with us</p>
        </ol>
        <ol className='card'>
            <h1>Legal</h1>
            <p>Terms & Conditions</p>
            <p>Cookie Policy</p>
            <p>Privacy Policy</p>
        </ol>
       </div>
       <div>
        <ol className='card'>
            <h1>Available in:</h1>
            <p>Bangalore</p>
            <p>Gurgaon</p>
            <p>Hyderabad</p>
            <p>Delhi</p>
            <p>Mumbai</p>
            <p>Pune</p>
        </ol>
       </div>
       <div>
        <ol className='card'>
            <h1>Life at swiggy</h1>
            <p>Explore with Swiggy</p>
            <p>Swiggy News</p>
            <p>Snackables</p>
        </ol>
       </div>
       <div className='card2'>
        <ol>
            <h1>Social Likes</h1>
            <div className='card3'>
                        <img src="data:image/png;base64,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" alt="" />
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRutaQB58HQrFkfFevL5K5idaOiQrB85JMJHg&s" alt="" />

            </div>
        </ol>
       </div>
    </div>

  )
}

export default Footer
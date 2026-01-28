import React from 'react'
import "./navbar.css"

const Navbar = () => {
  return (
    <div>
        <div className='main-container'>
            <div>
                 <img className='logo-style' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtOvjazQo3iSjjvTzg4pOV0bJnozGGyUMylw&s" alt="logo" />
            </div>
            <div>
                <ol className='ol-style'>
                    <li>Home</li>
                    <li>About us</li>
                    <li>contact us</li>
                    <li>Location</li>
                    <li><button className='button'>Login</button></li>
                </ol>
            </div>
        </div>
       
    </div>
  )
}

export default Navbar

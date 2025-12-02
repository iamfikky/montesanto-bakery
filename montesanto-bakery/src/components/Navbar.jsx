import React from 'react'
import { Link } from 'react-router-dom'

const whatsappNumber = "+2348012345678"

export default function Navbar(){
  return (
    <nav className="nav">
      <div className="brand">
        <img src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=200&auto=format&fit=crop&ixlib=rb-4.0.3&s=0d7d9a93e6f2a1be6f1dd0f1ee0c3f77" alt="logo" style={{width:48,height:48,borderRadius:10,objectFit:'cover'}}/>
        <div>
          <div style={{fontSize:16}}>Montesanto Bakery</div>
          <div style={{fontSize:12,color:'#8b8b8b'}}>Osogbo </div>
        </div>
      </div>

      <div>
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/reviews">Reviews</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <a className="cta" href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`} style={{marginLeft:14}}>Order on WhatsApp</a>
      </div>
    </nav>
  )
}

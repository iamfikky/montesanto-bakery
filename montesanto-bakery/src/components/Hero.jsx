import React from 'react'
import { Link } from 'react-router-dom'

const whatsapp = 'https://wa.me/2348012345678'

export default function Hero(){
  const bg = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=1a2b3c4d5e6f'
  return (
    <div className="hero" style={{backgroundImage:`linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url(${bg})`}}>
      <div className="content">
        <h1>Freshly Baked. Perfectly Grilled. Made With Love.</h1>
        <p>Osogbo’s Most Loved Bakery & Kitchen — pastries, shawarma, peppered chicken, BBQ fish and hot plates.</p>
        <div style={{display:'flex',gap:10,justifyContent:'center',marginTop:12}}>
          <a className="cta" href={whatsapp}>Order on WhatsApp</a>
          <a className="cta" href="tel:+2348012345678" style={{background:'#6b3f33'}}>Call Now</a>
          <Link to="/menu" className="cta" style={{background:'#d9a24a'}}>View Menu</Link>
        </div>
      </div>
    </div>
  )
}

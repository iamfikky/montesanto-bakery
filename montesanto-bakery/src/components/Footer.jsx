import React from 'react'
export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        <div style={{marginBottom:8}}>Visit us: Montesanto Bakery — Osogbo, Osun State</div>
        <div style={{marginBottom:8}}>Call: <a href="tel:+2348012345678">+234 801 234 5678</a> • <a href="https://wa.me/2348012345678">WhatsApp</a></div>
        <div style={{fontSize:13,color:'#9b9b9b'}}>© {new Date().getFullYear()} Montesanto Bakery — Freshly baked, perfectly grilled.</div>
      </div>
    </footer>
  )
}

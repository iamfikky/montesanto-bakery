import React from 'react'

export default function Contact(){
  return (
    <section className="container">
      <h1>Contact</h1>
      <div style={{display:'flex',gap:20,flexWrap:'wrap',marginTop:12}}>
        <div className="card" style={{flex:'1 1 300px'}}>
          <h3>Call</h3>
          <p><a href="tel:+2348012345678">+234 801 234 5678</a></p>
          <h3>WhatsApp</h3>
          <p><a href="https://wa.me/2348012345678">Order on WhatsApp</a></p>
          <h3>Email</h3>
          <p><a href="mailto:hello@montesantobakery.ng">hello@montesantobakery.ng</a></p>
          <h3>Opening Hours</h3>
          <p>Mon–Sun: 7:00 AM – 10:00 PM</p>
        </div>
        <div style={{flex:'1 1 300px'}}>
          <h3>Find Us</h3>
          <div className="card">
            <iframe title="Montesanto Bakery - Osogbo" src="https://www.google.com/maps?q=Osogbo+Nigeria&output=embed" style={{width:'100%',height:250,border:0,borderRadius:8}}/>
          </div>
        </div>
      </div>

      <div style={{marginTop:18}}>
        <h3>Socials</h3>
        <p><a href="#">Instagram</a> • <a href="#">Facebook</a> • <a href="#">TikTok</a></p>
      </div>
    </section>
  )
}

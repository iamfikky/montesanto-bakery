import React from 'react'

export default function About(){
  return (
    <section className="container">
      <h1>About Montesanto Bakery</h1>
      <p style={{color:'#6b6b6b'}}>Montesanto Bakery began with a simple idea: serve clean, tasty meals and warm hospitality to the people of Osogbo. We bake fresh pastries every morning, grill savory dishes to perfection, and prepare hot plates for families and parties.</p>
      <div style={{display:'flex',gap:12,marginTop:16,flexWrap:'wrap'}}>
        <div className="card" style={{flex:'1 1 300px'}}>
          <h3>Our Mission</h3>
          <p style={{color:'#6b6b6b'}}>Provide delicious, high-quality food with fast service and a smile. We strive for cleanliness, freshness, and community trust.</p>
        </div>
        <div className="card" style={{flex:'1 1 300px'}}>
          <h3>Our Promise</h3>
          <p style={{color:'#6b6b6b'}}>Hospitality, premium taste and consistency. We are proud of our 5.0 ★★★★★ Google rating from 50 reviews.</p>
        </div>
      </div>

      <section style={{marginTop:18}}>
        <h2>Meet The Team</h2>
        <p style={{color:'#6b6b6b'}}>A handful of dedicated bakers and cooks, and a friendly front-of-house team—working daily to make your meals memorable.</p>
      </section>
    </section>
  )
}

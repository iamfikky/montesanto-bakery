import React from 'react'
import Hero from '../components/Hero'
import { Link } from 'react-router-dom'

const sampleFeatured = [
  {id:1,name:'Peppered Chicken',img:'https://images.unsplash.com/photo-1604908177162-2b05f7e3f9b2?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=7c1f0b6b2f9c6d1f7b8c5d1b4b2a3f8f',desc:'Spicy, juicy and perfectly roasted',price:'₦2,500'},
  {id:2,name:'Shawarma Plate',img:'https://images.unsplash.com/photo-1571091718767-18a7d7a3f7a8?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=86a5f2c89c6f2f7b9d2b4e6f7c6a2e1f',desc:'Loaded with fresh toppings',price:'₦1,800'},
  {id:3,name:'Assorted Pastries',img:'https://images.unsplash.com/photo-1548365328-5f7f7b2b3f1f?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=f2b4c6a7d1e8f2c3b4a5d6e7f8a9b0c1',desc:'Freshly baked everyday',price:'From ₦200'}
]

export default function Home(){
  return (
    <div>
      <Hero />
      <section className="container">
        <h2 style={{marginTop:6}}>Featured</h2>
        <div className="grid cols-3" style={{marginTop:12}}>
          {sampleFeatured.map(it=> (
            <div key={it.id} className="card">
              <img src={it.img} alt={it.name} className="item-img"/>
              <h3 style={{margin:'10px 0 6px'}}>{it.name}</h3>
              <p style={{margin:'0 0 8px',color:'#6b6b6b'}}>{it.desc}</p>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <div className="price">{it.price}</div>
                <Link to="/menu" className="cta">View Menu</Link>
              </div>
            </div>
          ))}
        </div>

        <section style={{marginTop:28}}>
          <h2>Why People Love Us</h2>
          <div style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:12}}>
            <div className="card" style={{flex:'1 1 220px'}}>
              <strong>Freshness</strong>
              <p style={{margin:6,color:'#6b6b6b'}}>Baked & cooked daily with premium ingredients.</p>
            </div>
            <div className="card" style={{flex:'1 1 220px'}}>
              <strong>Hospitality</strong>
              <p style={{margin:6,color:'#6b6b6b'}}>Friendly staff and quick service.</p>
            </div>
            <div className="card" style={{flex:'1 1 220px'}}>
              <strong>Delivery</strong>
              <p style={{margin:6,color:'#6b6b6b'}}>Fast, reliable delivery and easy WhatsApp ordering.</p>
            </div>
          </div>
        </section>

        <section style={{marginTop:28}}>
          <h2>Real Reviews</h2>
          <div className="grid" style={{gridTemplateColumns:'1fr 1fr',gap:12,marginTop:12}}>
            <div className="card">
              “Every dish is a masterpiece—perfectly cooked and full of balanced flavors.”
            </div>
            <div className="card">
              “Their peppered chicken is heavenly. We die here!”
            </div>
            <div className="card">
              “Best hot plates in Osun State. You’ll keep coming back for more.”
            </div>
            <div className="card">
              “Very delicious food and great delivery service.”
            </div>
          </div>
          <div style={{marginTop:12}}>
            <Link to="/reviews" className="cta">Read All Reviews</Link>
          </div>
        </section>
      </section>
    </div>
  )
}

import React from 'react'
import { MENU } from '../data/menu'

const whatsapp = 'https://wa.me/2348012345678'

export default function Menu(){
  return (
    <section className="container">
      <h1>Menu</h1>
      {MENU.map(cat=> (
        <div key={cat.id} style={{marginTop:18}}>
          <h2>{cat.category}</h2>
          <div className="grid cols-3" style={{marginTop:10}}>
            {cat.items.map(item=> (
              <div className="card" key={item.id}>
                <img src={item.img} alt={item.name} className="item-img"/>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:8}}>
                  <div>
                    <h3 style={{margin:0}}>{item.name}</h3>
                    <p style={{margin:4,color:'#6b6b6b'}}>{item.desc}</p>
                  </div>
                  <div style={{textAlign:'right'}}>
                    <div className="price">{item.price}</div>
                    <a className="cta" href={`${whatsapp}?text=Hi%20I%27d%20like%20to%20order%20${encodeURIComponent(item.name)}`} style={{display:'inline-block',marginTop:8}}>Order on WhatsApp</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

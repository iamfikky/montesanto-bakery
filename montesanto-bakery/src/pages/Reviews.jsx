import React from 'react'

const REVIEWS = [
  "Every dish is a masterpiece—perfectly cooked and full of balanced flavors.",
  "Their peppered chicken is heavenly. We die here!",
  "Best hot plates in Osun State. You’ll keep coming back for more.",
  "Very delicious food and great delivery service.",
  "Best restaurant in Osogbo. Customer service top-notch.",
  "Clean and tasty meals. Workers are caring and friendly.",
  "Barbecue fish and asun are always a hit at our parties."
]

export default function Reviews(){
  return (
    <section className="container">
      <h1>Customer Reviews</h1>
      <p style={{color:'#6b6b6b'}}>Real customers — compiled from Google reviews and in-store feedback.</p>
      <div className="reviews" style={{marginTop:12}}>
        {REVIEWS.map((r,i)=> (
          <div className="review-card" key={i}>
            <p style={{margin:0,fontStyle:'italic'}}>{`"${r}"`}</p>
            <div style={{marginTop:10,fontSize:13,color:'#6b6b6b'}}>— Verified customer</div>
          </div>
        ))}
      </div>

      <section style={{marginTop:20}}>
        <h2>Why People Say Nice Things</h2>
        <div style={{display:'flex',gap:12,flexWrap:'wrap',marginTop:8}}>
          <div className="card">Delicious and yummy</div>
          <div className="card">Top-notch customer service</div>
          <div className="card">Cozy atmosphere</div>
          <div className="card">Prompt delivery</div>
          <div className="card">Presentation perfect</div>
        </div>
      </section>
    </section>
  )
}

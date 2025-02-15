import React from 'react'
import "./Person.css"

function Product({person,addToCart}) {
  return (
    <div class="card">
    <div class="card-border-top">
    </div>
    <div class="img">
        <img src={person.img} alt={person.name} />
    </div>
    <span> {person.name}</span>
    <p class="job">
        {person.desc}
        <span style={{fontSize:"30px",font:"bolder", margin:0}}>${person.salary}</span>
    </p>
    <button onClick={()=>addToCart(person)}> Add in team
    </button>
  </div>
  )
}

export default Product
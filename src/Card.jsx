import React from "react";
import Reactdom from "react-dom/client"

function Card(props){
  return(
   <div className="card">
  <div className="image">
    <img src={props.image} alt={props.name} />
  </div>

  <div className="detail">
    <div className="name">
      <h2>{props.name}</h2>
      <h3>{props.hotel_name}</h3>
    </div>

    <div className="price-rating">
      <p className="price">₹ {props.price}</p>
      <p className="rating">⭐ {props.rating}</p>
    </div>

    <button>Add to Cart</button>
  </div>
</div>

  )

}
export default Card;
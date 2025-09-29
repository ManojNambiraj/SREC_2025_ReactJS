import React from "react";

function Card(props) {
  return (
    <div class="card" style={{ width: "18rem" }}>
      <img src={props.product.image} class="card-img-top" alt="..." />
      <div class="card-body">
        <h5 class="card-title">{props.product.productName}</h5>
        <h6 class="card-title">{props.product.price}</h6>
        <p class="card-text">{props.product.desc}</p>
        <button class="btn btn-primary" onClick={() => {props.handleAddToCart(props.product)}}>
          Add to cart
        </button>
      </div>
    </div>
  );
}

export default Card;

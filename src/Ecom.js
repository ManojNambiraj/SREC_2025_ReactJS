import React, { useState } from "react";
import "./App.css";
import Card from "./components/Card";
import img1 from "./assets/images/img1.jpg";
import img2 from "./assets/images/img2.jpg";

function Ecom() {
  const datas = [
    {
      id: 1,
      productName: "Apple",
      price: 125000,
      desc: "Some quick example text to build on the card",
      image: img1,
    },
    {
      id: 2,
      productName: "Sony",
      price: 45000,
      desc: "Some quick example text to build on the card",
      image: img2,
    },
    {
      id: 3,
      productName: "Xiomi",
      price: 12000,
      desc: "Some quick example text to build on the card",
      image: img1,
    },
    {
      id: 4,
      productName: "Nokia",
      price: 26000,
      desc: "Some quick example text to build on the card",
      image: img2,
    },
    {
      id: 5,
      productName: "Oppo",
      price: 18000,
      desc: "Some quick example text to build on the card",
      image: img1,
    },
  ];

  const [state, setState] = useState([]);

  const handleAddToCart = (product) => {
    setState([...state, product]);
  };

  const handleRemoveFromCart = (item) => {
    const filteredItem = state.filter((sItem) => sItem.id != item.id);
    setState(filteredItem);
  };

  return (
    <div className="container main ">
      <div className="row">
        <div className="left col-2">
          <ol class="list-group list-group-numbered">
            {state.map((item) => {
              return (
                <li class="list-group-item d-flex justify-content-between align-items-start">
                  <div class="ms-2 me-auto">
                    <div class="fw-bold">{item.productName}</div>
                    {item.price}
                  </div>
                  <button
                    class="badge text-bg-primary rounded-pill"
                    onClick={() => {
                      handleRemoveFromCart(item);
                    }}
                  >
                    x
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="right col-10">
          <div className="row">
            {datas.map((product) => {
              return (
                <Card product={product} handleAddToCart={handleAddToCart} />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Ecom;

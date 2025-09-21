import React, { use, useEffect, useState } from "react";
import Bottle from "../Bottle/Bottle";
import { addItem, getCart, removeItem } from "../../utilities/localStorage";
import Cart from "../Cart/Cart";

const Bottles = ({ bottlesPromise }) => {
  const bottles = use(bottlesPromise);
  //   console.log(bottles);

  //useEffect
  useEffect(() => {
    const storedCartIds = getCart();
    // console.log(storedCartIds);
    const storedCart = [];
    for (const id of storedCartIds) {
      //   console.log(id);
      const cartBottle = bottles.find((bottle) => bottle.id === id);
      if (cartBottle) {
        storedCart.push(cartBottle);
      }
    }
    console.log("storedCart", storedCart);
    setCart(storedCart);
  }, [bottles]);

  //buy now click an
  const [cart, setCart] = useState([]);
  const handleAddToCart = (bottle) => {
    // console.log("clicked",bottle);
    //step 9 set new value
    const newCart = [...cart, bottle];
    setCart(newCart);
    // console.log(newCart);

    //save the id in storage
    addItem(bottle.id);
  };
  // Remove Cart
  const handleRemoveCart = id=>{
    console.log('remove',id);
    const remainingCart = cart.filter(bottle=>bottle.id !== id)
    setCart(remainingCart)
    removeItem(id)
    
  }

  return (
    <div>
      <h3>Total Bottles: {bottles.length}</h3>
      <p>Added to Cart: {cart.length}</p>
      <Cart cart={cart} handleRemoveCart={handleRemoveCart}></Cart>

      <div className="grid grid-cols-3 gap-5 w-11/12 mx-auto">
        {bottles.map((bottle) => (
          <Bottle
            key={bottle.id}
            handleAddToCart={handleAddToCart}
            bottle={bottle}
          ></Bottle>
        ))}
      </div>
    </div>
  );
};

export default Bottles;

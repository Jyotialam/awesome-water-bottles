import React from "react";

const Cart = ({ cart,handleRemoveCart }) => {
  return (
    <div className="flex gap-2  rounded-2xl p-1 m-5">
      {cart.map((bottle) => (
        <div key={bottle.id} className="border border-gray-400 shadow-xl p-2 w-[100px] rounded-xl">
          <img className="w-full" src={bottle.img} alt="" />
          <h6 className="text-xs">{bottle.name}</h6>
          <p className="font-bold mb-2">${bottle.price}</p>
          <button  className="" onClick={()=>handleRemoveCart(bottle.id)}>x</button>
        </div>
      ))}
    </div>
  );
};

export default Cart;

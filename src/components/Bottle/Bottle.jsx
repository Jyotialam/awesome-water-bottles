import React from "react";

const Bottle = ({ bottle, handleAddToCart }) => {
//   console.log(bottle);
  //recive data singles data from object Api
  const {
    name,
    seller,
    price,
    stock,
    ratings,

    img,
  } = bottle;

  return (
    <div className="border border-teal-500 p-5 rounded-[20px] m-5 w-fit  space-y-2">
      <img className="w-[350px]  rounded-t-[20px] " src={img} alt="" />
      <h3 className="font-semibold">{name}</h3>
      <p>${price}</p>
      <p>{stock} Remaining</p>
      <p> Ratings: {ratings}/5</p>
      <p className="font-semibold">Seller: {seller}</p>
      <button onClick={()=>handleAddToCart(bottle)}>Buy Now</button>
    </div>
  );
};

export default Bottle;

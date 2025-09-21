/**
 * 1. to get something from local storage , you will get it as a  string
 * 2. convert this to javascript object/array
 */

//1. Get: localStorage থেকে cart load
const getCartFromLocalStorage = () => {
  const storedCartString = localStorage.getItem("cart");
  if (storedCartString) {
    const storedCart = JSON.parse(storedCartString);
    return storedCart;
  } else {
    return [];
  }
};

//3. Save: নতুন cart localStorage এ sav
const saveCartToLocalStorage = (cart) => {
  const cartStringified = JSON.stringify(cart);
  localStorage.setItem("cart", cartStringified);
};

//2. Add: নতুন item id যোগ
const addItemToCartLocalStorage = (id) => {
  const cart = getCartFromLocalStorage(); // আগের cart load করো
  const newCart = [...cart, id]; // নতুন id add করো
  //save new cart to the local storage
  saveCartToLocalStorage(newCart); // নতুন cart save করো
};
const removeFromLocalStorage = (id) => {
  const storedCart = getCartFromLocalStorage();
  const remainingCart = storedCart.filter((storedId) => storedId !== id);
  saveCartToLocalStorage(remainingCart);
};

export {
  getCartFromLocalStorage as getCart,
  addItemToCartLocalStorage as addItem,
  removeFromLocalStorage as removeItem,
};

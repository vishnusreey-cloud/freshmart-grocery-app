import React from "react";
import { useSelector, useDispatch } from "react-redux";
import "./Cart.css";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import { clearCart, decrementQuantity, incrementQuantity, removeFromCart } from "./CartSlice";
import {QRCode} from "react-qr-code";

function Cart() {
  let cartItems = useSelector((globalState) => globalState.cart);

  let totalAmount = cartItems.reduce( (total, item)=> total + (item.price * item.quantity), 0);

  let dispatch = useDispatch();

  return (
    <div className="cart-container">
      <button onClick={() => dispatch(clearCart())}>
  Clear Cart
</button>
      <h1>🛒 My Cart Details</h1>

      <ToastContainer position="top-right" autoClose={5000} />

      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty!</h2>
      ) : (
        
        cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <h3>Product Name: {item.name}</h3>

            <h3>Price: ₹{item.price}</h3>

            <h3>Quantity: {item.quantity}</h3>

            <h3>Total Price: ₹{item.price * item.quantity}</h3>

            <button onClick={() => {dispatch(removeFromCart(item));toast.error(`Product ${item.name} removed from cart successfully!`);}}>  
                Remove
              </button>
              
              <button onClick={() => dispatch(incrementQuantity(item)) }>
                 +
              </button> 

               <button onClick={() => dispatch(decrementQuantity(item)) }>
                 -
              </button> 
              
           </div>
           
        ))
        
      )}
      <h1>The total Amount {totalAmount} </h1>
      <QRCode value = {`upi://pay?pa=8317689305@ybl&pn=FreshMart&am=${totalAmount.toFixed(2)}&cu=INR`} />
    
    </div>
  );
}

export default Cart;
// src/components/Cart.jsx
import React, { useContext } from "react";
import styled from "styled-components";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const CartWrapper = styled.div`
  padding: 3rem;
  min-height: 100vh;
  background: linear-gradient(135deg, #fff7e6, #ffe0b3);
`;

const CartItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  margin-bottom: 1rem;
  padding: 1rem;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const Img = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  button {
    background: #f8b400;
    border: none;
    color: white;
    font-weight: bold;
    padding: 0.3rem 0.7rem;
    border-radius: 6px;
    cursor: pointer;

    &:hover {
      background: #e0a000;
    }
  }
`;

const RemoveButton = styled.button`
  background: #ff4d4d;
  color: white;
  border: none;
  padding: 0.4rem 0.9rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;

  &:hover {
    background: #e03e3e;
  }
`;

const Summary = styled.div`
  text-align: right;
  margin-top: 2rem;
  font-size: 1.2rem;
  font-weight: bold;
`;

const CheckoutButton = styled(Link)`
  display: inline-block;
  background: #f8b400;
  color: white;
  text-decoration: none;
  padding: 0.8rem 1.6rem;
  border-radius: 8px;
  margin-top: 1rem;
  font-weight: 600;

  &:hover {
    background: #e09c00;
  }
`;

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartWrapper>
      <h2>Your Cart 🛒</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cart.map((item) => (
          <CartItem key={item.id}>
            <Img src={item.image} alt={item.name} />
            <p>{item.name}</p>
            <QuantityControls>
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
              >
                −
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
            </QuantityControls>
            <p>₹{item.price * item.quantity}</p>
            <RemoveButton onClick={() => removeFromCart(item.id)}>
              Remove
            </RemoveButton>
          </CartItem>
        ))
      )}

      {cart.length > 0 && (
        <>
          <Summary>Total: ₹{total}</Summary>
          <CheckoutButton to="/payment">Proceed to Checkout</CheckoutButton>
        </>
      )}
    </CartWrapper>
  );
}

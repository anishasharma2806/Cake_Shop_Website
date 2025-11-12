// src/components/PlaceOrder.jsx
import React, { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const OrderContainer = styled.div`
  padding: 3rem 1rem;
  text-align: center;
`;

const Form = styled.form`
  background: #fff;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  max-width: 500px;
  margin: 0 auto;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.8rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 1rem;
  margin-bottom: 1rem;
`;

const Label = styled.label`
  display: block;
  font-weight: 600;
  text-align: left;
  margin-bottom: 0.3rem;
  color: #333;
`;

const Button = styled.button`
  background-color: #f8b400;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  color: white;
  font-weight: 600;
  padding: 0.9rem;
  width: 100%;
  font-size: 1rem;
  transition: all 0.3s ease;
  &:hover {
    background-color: #e0a800;
    color: black;
    transform: scale(1.02);
  }
  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

const RadioGroup = styled.div`
  display: flex;
  justify-content: space-around;
  margin: 1rem 0;
`;

export default function PlaceOrder() {
  const { cartItems, cartTotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [paymentOption, setPaymentOption] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty. Add items to proceed.");
      navigate("/");
      return;
    }

    if (!name.match(/^[A-Za-z ]{3,}$/)) {
      alert("Enter a valid full name.");
      return;
    }
    if (!phone.match(/^[6-9]\\d{9}$/)) {
      alert("Enter a valid 10-digit phone number.");
      return;
    }
    if (!address.trim() || !city.trim() || !state.trim()) {
      alert("Please fill in all address fields.");
      return;
    }
    if (!pincode.match(/^\\d{6}$/)) {
      alert("Enter a valid 6-digit pincode.");
      return;
    }
    if (!paymentOption) {
      alert("Please select a payment option.");
      return;
    }

    const userAddress = { name, phone, address, city, state, pincode };

    // Ensure all prices are numeric
    const formattedItems = cartItems.map((item) => ({
      ...item,
      price: Number(item.price),
    }));

    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      items: formattedItems,
      address: userAddress,
      total: cartTotal,
      paymentMode:
        paymentOption === "COD" ? "Cash on Delivery" : "Online Payment",
    };

    // Store order in localStorage
    const existing = JSON.parse(localStorage.getItem("orders")) || [];
    localStorage.setItem("orders", JSON.stringify([...existing, newOrder]));

    clearCart();

    // Navigate accordingly
    if (paymentOption === "COD") {
      navigate("/confirmation", { state: newOrder });
    } else {
      navigate("/payment", { state: newOrder });
    }
  };

  return (
    <OrderContainer>
      <h1>Place Your Order</h1>
      <Form onSubmit={handleSubmit}>
        <Label>Full Name</Label>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <Label>Phone Number</Label>
        <Input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <Label>Delivery Address</Label>
        <Input
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <Label>City</Label>
        <Input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
        />

        <Label>State</Label>
        <Input
          value={state}
          onChange={(e) => setState(e.target.value)}
          required
        />

        <Label>Pincode</Label>
        <Input
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
          required
        />

        <Label>Payment Option</Label>
        <RadioGroup>
          <label>
            <input
              type="radio"
              name="payment"
              value="COD"
              checked={paymentOption === "COD"}
              onChange={(e) => setPaymentOption(e.target.value)}
            />{" "}
            Cash on Delivery
          </label>
          <label>
            <input
              type="radio"
              name="payment"
              value="ONLINE"
              checked={paymentOption === "ONLINE"}
              onChange={(e) => setPaymentOption(e.target.value)}
            />{" "}
            Online Payment
          </label>
        </RadioGroup>

        <Button type="submit">
          {paymentOption === "ONLINE"
            ? "Proceed to Online Payment"
            : "Place COD Order"}
        </Button>
      </Form>
    </OrderContainer>
  );
}

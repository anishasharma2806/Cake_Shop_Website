import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styled from "styled-components";

const Container = styled.div`
  text-align: center;
  padding: 3rem 1rem;
`;

const StepContainer = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 2rem 0;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    height: 4px;
    background: #ccc;
    top: 50%;
    left: 10%;
    right: 10%;
    transform: translateY(-50%);
  }
`;

const Step = styled.div`
  position: relative;
  z-index: 1;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${(p) => (p.active ? "#f8b400" : "#ddd")};
  color: ${(p) => (p.active ? "white" : "#555")};
  line-height: 40px;
  font-weight: bold;
  transition: 0.4s;
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem; /* ✅ adds space between the two buttons */
  margin-top: 1.5rem;
`;

const Button = styled.button`
  background: #f8b400;
  color: white;
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: 0.3s;
  &:hover {
    background: #e0a800;
  }
`;

const steps = [
  "Order Placed",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

export default function Confirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const state =
    location.state || JSON.parse(localStorage.getItem("lastOrder") || "{}");
  const { address = {}, total = 0, paymentMode = "N/A" } = state;

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 1800000); // ✅ updates every 30 minutes
    return () => clearInterval(timer);
  }, []);

  return (
    <Container>
      <h1>Order Placed Successfully!</h1>
      <p>Thank you for shopping with us 🎉</p>
      <p>
        <strong>Payment Mode:</strong> {paymentMode} <br />
        <strong>Total:</strong> ₹{Number(total).toFixed(2)}
      </p>
      <p>
        Delivering to: <br />
        {address.name}, {address.address}, {address.city}, {address.state} -{" "}
        {address.pincode}
      </p>

      <StepContainer>
        {steps.map((label, idx) => (
          <Step key={idx} active={idx <= progress} title={label}></Step>
        ))}
      </StepContainer>

      <p style={{ fontWeight: 600 }}>{steps[progress]}</p>

      {/* ✅ Added proper button layout with spacing */}
      <ButtonContainer>
        <Button onClick={() => navigate("/order-history")}>
          View Order History
        </Button>
        <Button onClick={() => navigate("/")}>Continue Shopping</Button>
      </ButtonContainer>
    </Container>
  );
}

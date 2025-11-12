// src/components/CartToast.jsx
import React, { useContext } from "react";
import styled from "styled-components";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const ToastContainer = styled.div`
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: #f8b400;
  color: white;
  padding: 1rem 1.5rem;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  animation: fadeIn 0.4s ease;
  z-index: 999;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const ViewButton = styled.button`
  background: white;
  color: #f8b400;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
  &:hover {
    background: #ffe7a1;
  }
`;

export default function CartToast() {
  const { toastVisible, lastAddedItem } = useContext(CartContext);
  const navigate = useNavigate();

  if (!toastVisible || !lastAddedItem) return null;

  return (
    <ToastContainer>
      <span>
        Added <strong>{lastAddedItem.name}</strong> to Cart
      </span>
      <ViewButton onClick={() => navigate("/cart")}>View Cart</ViewButton>
    </ToastContainer>
  );
}

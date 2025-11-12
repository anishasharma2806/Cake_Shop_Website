import React from "react";
import styled from "styled-components";

const Popup = styled.div`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  background: #f8b400;
  color: white;
  padding: 1rem 2rem;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  font-weight: 600;
  z-index: 1000;
  animation: fadeIn 0.5s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export default function CartPopup({ visible }) {
  if (!visible) return null;
  return <Popup>🛒 Item added to cart!</Popup>;
}

// src/components/StyledComponents.js
import styled from "styled-components";
import { Link } from "react-router-dom";
export const HeaderContainer = styled.header`
  background-color: #f8b400;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`;

export const FooterContainer = styled.footer`
  background-color: #333;
  color: #fff;
  text-align: center;
  padding: 1rem;
  position: fixed;
  width: 100%;
  bottom: 0;
`;

export const ProductContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  padding: 2rem;
`;

export const ProductCard = styled.div`
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  margin: 1rem;
  padding: 1rem;
  text-align: center;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`;

export const Button = styled.button`
  background-color: #f8b400;
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  font-size: 0.95rem;

  &:hover {
    background-color: #e0a800;
    color: black;
    transform: scale(1.03);
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

export const PrimaryButton = styled(Link)`
  background-color: #f8b400;
  color: white;
  text-decoration: none;
  padding: 0.6rem 1.2rem;
  border-radius: 6px;
  font-weight: 600;
  transition: all 0.3s ease;
  display: inline-block;
  font-size: 0.95rem;

  &:hover {
    background-color: #e0a800;
    color: black;
    transform: scale(1.03);
  }
`;

// Padding container for page sections
export const ContainerPad = styled.div`
  padding: 2rem 1.5rem;
  max-width: 900px;
  margin: 2rem auto;
  background-color: #f9f9f9;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
`;

// Common input fields for forms (used in Payment)
export const Field = styled.input`
  width: 100%;
  padding: 0.7rem;
  border-radius: 6px;
  border: 1px solid #ccc;
  margin-bottom: 1rem;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #f8b400;
  }
`;

// Common label for inputs
export const Label = styled.label`
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 0.4rem;
`;

// Two-column row for card fields (expiry/CVV)
export const Row = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
`;

// Horizontal group for radio buttons
export const RadioRow = styled.div`
  display: flex;
  justify-content: space-around;
  margin: 1rem 0;
  font-weight: 500;
`;

// Highlight box for warnings or info
export const Banner = styled.div`
  background-color: #fff3cd;
  color: #856404;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  margin: 2rem 0;
  font-weight: 600;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
`;

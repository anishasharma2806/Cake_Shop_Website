// src/components/ProductDetail.js
import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import products from "../data/productsData.js";
import { CartContext } from "../context/CartContext";
import styled from "styled-components";
import { Button } from "./StyledComponents";

const DetailContainer = styled.div`
  max-width: 900px;
  margin: 3rem auto;
  padding: 2rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const ProductImage = styled.img`
  width: 100%;
  max-width: 400px;
  border-radius: 10px;
  margin-bottom: 1rem;
`;

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const { addToCart } = useContext(CartContext);

  return (
    <DetailContainer>
      <h1>{product.name}</h1>
      <ProductImage src={product.image} alt={product.name} />
      <p>{product.description}</p>
      <p>₹{product.price}</p>
      <Button onClick={() => addToCart(product)}>Add to Cart</Button>
    </DetailContainer>
  );
};

export default ProductDetail;

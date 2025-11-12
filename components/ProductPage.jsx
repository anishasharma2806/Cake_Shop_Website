// src/components/ProductPage.js
import React from "react";
import products from "../data/productsData.js";
import {
  ProductContainer,
  ProductCard,
  PrimaryButton,
} from "./StyledComponents";
import { Link } from "react-router-dom";

const ProductPage = () => {
  return (
    <ProductContainer>
      {products.map((product) => (
        <ProductCard key={product.id}>
          <img src={product.image} alt={product.name} />
          <h2>{product.name}</h2>
          <p>${product.price}</p>
          <PrimaryButton to={`/products/${product.id}`}>
            View Details
          </PrimaryButton>
        </ProductCard>
      ))}
    </ProductContainer>
  );
};

export default ProductPage;

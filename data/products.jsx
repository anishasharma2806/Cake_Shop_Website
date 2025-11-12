// src/components/Products.jsx
import React, { useContext, useState, useEffect } from "react";
import Slider from "react-slick";
import styled from "styled-components";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import productsData from "./productsData";
const Wrapper = styled.div`
  padding: 3rem 1.5rem;
  background: linear-gradient(135deg, #fff8e7, #ffe6cc);
  min-height: 100vh;
  text-align: center;
  box-sizing: border-box;
`;

const Title = styled.h2`
  font-size: 2.2rem;
  font-weight: 800;
  color: #222;
  margin-bottom: 2rem;
  text-shadow: 1px 1px #fff;
`;

const ProductCard = styled.div`
  background: #fff;
  border-radius: 15px;
  padding: 1.2rem;
  margin: 0 0.6rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  }

  @media (max-width: 768px) {
    margin: 0.5rem;
  }
`;

const Img = styled.img`
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 1rem;
`;

const ProductName = styled.h3`
  font-size: 1.2rem;
  color: #333;
  font-weight: 700;
`;

const Description = styled.p`
  font-size: 0.95rem;
  color: #666;
  height: 45px;
  overflow: hidden;
`;

const Price = styled.p`
  color: #f8b400;
  font-weight: bold;
  font-size: 1.1rem;
  margin: 0.8rem 0;
`;

const Button = styled.button`
  background: #f8b400;
  color: white;
  padding: 0.6rem 1.3rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.95rem;

  &:hover {
    background: #e09c00;
    transform: scale(1.05);
  }
`;

const AddedPopup = styled.div`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  background: #f8b400;
  color: white;
  padding: 1rem 1.5rem;
  border-radius: 10px;
  font-weight: 600;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  animation: fadeInOut 2s ease forwards;
  z-index: 999;

  @keyframes fadeInOut {
    0% {
      opacity: 0;
      transform: translateY(10px);
    }
    20% {
      opacity: 1;
      transform: translateY(0);
    }
    80% {
      opacity: 1;
      transform: translateY(0);
    }
    100% {
      opacity: 0;
      transform: translateY(20px);
    }
  }
`;

function Products() {
  const { addToCart } = useContext(CartContext);
  const [showPopup, setShowPopup] = useState(false);

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 800,
    autoplaySpeed: 2000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  return (
    <Wrapper>
      <Title>🍰 Our Bestsellers</Title>
      <Slider {...settings}>
        {products.map((p) => (
          <ProductCard key={p.id}>
            <Img src={p.image} alt={p.name} />
            <ProductName>{p.name}</ProductName>
            <Description>{p.description}</Description>
            <Price>₹{p.price}</Price>
            <Button onClick={() => handleAddToCart(p)}>Add to Cart</Button>
          </ProductCard>
        ))}
      </Slider>

      {showPopup && <AddedPopup>🧁 Added to Cart!</AddedPopup>}
    </Wrapper>
  );
}

export default productsData;

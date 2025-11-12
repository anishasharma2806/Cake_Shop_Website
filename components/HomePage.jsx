// src/components/HomePage.js
import React from "react";
import { motion } from "framer-motion";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import products from "../data/productsData.js";
import { PrimaryButton } from "./StyledComponents";
import { Link } from "react-router-dom";

const HomePage = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      style={{
        backgroundColor: "#f4f4f4",
        minHeight: "100vh",
        paddingBottom: "3rem",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginTop: "1.5rem",
          fontWeight: "700",
          color: "#111",
        }}
      >
        Welcome to Cake Shop
      </h1>

      <div style={{ padding: "2rem 3rem" }}>
        <Slider {...settings}>
          {products.map((product) => (
            <div
              key={product.id}
              style={{
                background: "#fff",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                margin: "1rem",
                padding: "1rem",
                textAlign: "center",
                transition: "transform 0.3s ease",
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "95%",
                  height: "220px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
              <h3
                style={{
                  marginTop: "1rem",
                  fontWeight: "700",
                  fontSize: "1.2rem",
                  color: "#000",
                }}
              >
                {product.name}
              </h3>
              <p
                style={{
                  fontSize: "1rem",
                  color: "#333",
                  marginBottom: "1rem",
                }}
              >
                ₹{product.price}
              </p>
              <PrimaryButton as={Link} to={`/products/${product.id}`}>
                View Details
              </PrimaryButton>
            </div>
          ))}
        </Slider>
      </div>
    </motion.div>
  );
};

export default HomePage;

// src/components/Header.jsx
import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import styled from "styled-components";
import { CartContext } from "../context/CartContext";
import { ShoppingCart } from "lucide-react";

const HeaderContainer = styled.header`
  background-color: #f8b400;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  position: sticky;
  top: 0;
  z-index: 1000;

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 1rem;
  }
`;

const Logo = styled(Link)`
  color: white;
  font-size: 1.8rem;
  font-weight: bold;
  text-decoration: none;

  &:hover {
    color: #fff7d6;
  }
`;

const NavLinks = styled.nav`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    justify-content: center;
    margin-top: 0.8rem;
  }
`;

const StyledLink = styled(Link)`
  color: ${({ $active }) => ($active ? "#fff" : "#222")};
  background-color: ${({ $active }) => ($active ? "#00000040" : "transparent")};
  text-decoration: none;
  font-weight: 600;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: all 0.3s ease;

  &:hover {
    background-color: #fecf7a;
    color: white;
  }
`;

const CartIconWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const CartCount = styled.span`
  position: absolute;
  top: -6px;
  right: -8px;
  background: red;
  color: white;
  font-size: 0.7rem;
  font-weight: bold;
  border-radius: 50%;
  padding: 0.15rem 0.4rem;
`;

const ViewCartPopup = styled.div`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  background: #f8b400;
  color: white;
  padding: 1rem 1.8rem;
  border-radius: 10px;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  z-index: 1200;
  animation: fadeIn 0.5s ease;
  display: flex;
  align-items: center;
  gap: 0.6rem;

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

  a {
    background: white;
    color: black;
    padding: 0.3rem 0.7rem;
    border-radius: 5px;
    font-weight: 600;
    text-decoration: none;
  }

  a:hover {
    background: black;
    color: white;
  }
`;

const Header = () => {
  const { cart, showPopup } = useContext(CartContext);
  const location = useLocation();

  return (
    <>
      <HeaderContainer>
        <Logo to="/">Cake Shop</Logo>
        <NavLinks>
          <StyledLink to="/" $active={location.pathname === "/"}>
            Home
          </StyledLink>
          <StyledLink
            to="/products"
            $active={location.pathname.startsWith("/products")}
          >
            Products
          </StyledLink>
          <StyledLink
            to="/order-history"
            $active={location.pathname.startsWith("/order-history")}
          >
            Orders
          </StyledLink>
          <StyledLink to="/cart" $active={location.pathname === "/cart"}>
            <CartIconWrapper>
              <ShoppingCart size={22} />
              {cart?.length > 0 && <CartCount>{cart.length}</CartCount>}
            </CartIconWrapper>
          </StyledLink>
        </NavLinks>
      </HeaderContainer>

      {showPopup && (
        <ViewCartPopup>
          🧁 Item added to cart!
          <Link to="/cart">View Cart</Link>
        </ViewCartPopup>
      )}
    </>
  );
};

export default Header;

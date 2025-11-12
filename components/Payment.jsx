// src/components/Payment.jsx
import React, { useState, useContext } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Container = styled.div`
  display: flex;
  flex-wrap: wrap;
  max-width: 1100px;
  margin: 2rem auto;
  gap: 2rem;
`;

const MainSection = styled.div`
  flex: 2;
  background: #fff;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
  min-width: 350px;
`;

const Sidebar = styled.div`
  flex: 1;
  background: #fff;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
  height: fit-content;
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 1rem;
`;

const StepBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 10%;
    right: 10%;
    height: 3px;
    background: #ccc;
    z-index: 0;
    transform: translateY(-50%);
  }
`;

const StepCircle = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: ${(p) => (p.active ? "#f8b400" : "#ddd")};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
  font-weight: bold;
  font-size: 0.9rem;
  transition: 0.4s;
`;

const Button = styled.button`
  background: #f8b400;
  color: #fff;
  font-weight: 600;
  border: none;
  padding: 0.9rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  width: 100%;
  margin-top: 1.5rem;
  font-size: 1rem;
  transition: 0.3s;
  &:hover {
    background: #e0a800;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 0.8rem;
  margin-top: 0.5rem;
  border: 1.5px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  &:focus {
    outline: none;
    border-color: #f8b400;
  }
`;

const RadioGroup = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 1rem 0;
`;

const RadioLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.8rem;
  border: 2px solid ${(p) => (p.checked ? "#f8b400" : "#ccc")};
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s;
`;

const ProductCard = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
`;

const ProductInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  img {
    width: 70px;
    height: 70px;
    border-radius: 8px;
    object-fit: cover;
  }
`;

const BillDetails = styled.div`
  line-height: 1.6;
  font-size: 0.95rem;
`;

const steps = ["Summary", "Address", "Payment", "Done"];

export default function Payment() {
  const navigate = useNavigate();
  const { cart, clearCart } = useContext(CartContext);

  const [step, setStep] = useState(1);
  const [method, setMethod] = useState("");
  const [payType, setPayType] = useState("CARD");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [deliveryDetails, setDeliveryDetails] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = total * 0.05;
  const delivery = total < 500 ? 40 : 0;
  const grandTotal = total + tax + delivery;

  const handleAddressChange = (e) =>
    setDeliveryDetails({ ...deliveryDetails, [e.target.name]: e.target.value });

  const validateAddress = () => {
    const { name, phone, street, city, state, pincode } = deliveryDetails;
    if (!name || !phone || !street || !city || !state || !pincode) {
      alert("Please fill all address fields.");
      return false;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      alert("Enter a valid 10-digit phone number.");
      return false;
    }
    if (!/^\d{6}$/.test(pincode)) {
      alert("Enter a valid 6-digit pincode.");
      return false;
    }
    return true;
  };

  const saveOrder = (mode) => {
    const newOrder = {
      id: Date.now(),
      address: deliveryDetails,
      total: grandTotal,
      paymentMode: mode,
      date: new Date().toLocaleString(),
      status: "Order Placed",
    };
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    localStorage.setItem(
      "orders",
      JSON.stringify([...existingOrders, newOrder])
    );
    localStorage.setItem("lastOrder", JSON.stringify(newOrder));
    clearCart();
    navigate("/confirmation", { state: newOrder });
  };

  const handlePayment = () => {
    if (!method) return alert("Select a payment method.");
    if (method === "COD") return saveOrder("Cash on Delivery");

    const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setOtp(generatedOtp);
    setOtpSent(true);
    setTimeout(() => alert(`OTP sent to your number: ${generatedOtp}`), 1000);
  };

  const verifyOtp = () => {
    if (enteredOtp === otp) {
      saveOrder(payType === "CARD" ? "Card Payment" : "UPI Payment");
    } else alert("Invalid OTP");
  };

  return (
    <Container>
      <MainSection>
        <StepBar>
          {steps.map((label, i) => (
            <StepCircle key={label} active={i < step}>
              {i + 1}
            </StepCircle>
          ))}
        </StepBar>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
            >
              <Title>🛒 Order Summary</Title>
              {cart.map((item) => (
                <ProductCard key={item.id}>
                  <ProductInfo>
                    <img src={item.image} alt={item.name} />
                    <div>
                      <strong>{item.name}</strong>
                      <p>{item.description}</p>
                      <p>Qty: {item.quantity}</p>
                    </div>
                  </ProductInfo>
                  <p>₹{item.price * item.quantity}</p>
                </ProductCard>
              ))}
              <Button onClick={() => setStep(2)}>Next → Add Address</Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
            >
              <Title>📍 Delivery Address</Title>
              <Input
                name="name"
                placeholder="Full Name"
                onChange={handleAddressChange}
              />
              <Input
                name="phone"
                placeholder="Phone Number"
                onChange={handleAddressChange}
              />
              <Input
                name="street"
                placeholder="Street / Building / Area"
                onChange={handleAddressChange}
              />
              <Input
                name="city"
                placeholder="City"
                onChange={handleAddressChange}
              />
              <Input
                name="state"
                placeholder="State"
                onChange={handleAddressChange}
              />
              <Input
                name="pincode"
                placeholder="Pincode"
                onChange={handleAddressChange}
              />
              <Button onClick={() => validateAddress() && setStep(3)}>
                Next → Payment
              </Button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
            >
              <Title>💳 Payment Options</Title>
              <RadioGroup>
                <RadioLabel checked={method === "COD"}>
                  <input
                    type="radio"
                    value="COD"
                    checked={method === "COD"}
                    onChange={(e) => setMethod(e.target.value)}
                  />
                  Cash on Delivery
                </RadioLabel>
                <RadioLabel checked={method === "ONLINE"}>
                  <input
                    type="radio"
                    value="ONLINE"
                    checked={method === "ONLINE"}
                    onChange={(e) => setMethod(e.target.value)}
                  />
                  Online Payment
                </RadioLabel>
              </RadioGroup>

              {method === "ONLINE" && !otpSent && (
                <>
                  <RadioGroup>
                    <RadioLabel checked={payType === "CARD"}>
                      <input
                        type="radio"
                        name="type"
                        value="CARD"
                        checked={payType === "CARD"}
                        onChange={(e) => setPayType(e.target.value)}
                      />
                      Card
                    </RadioLabel>
                    <RadioLabel checked={payType === "UPI"}>
                      <input
                        type="radio"
                        name="type"
                        value="UPI"
                        checked={payType === "UPI"}
                        onChange={(e) => setPayType(e.target.value)}
                      />
                      UPI
                    </RadioLabel>
                  </RadioGroup>

                  {payType === "CARD" && (
                    <>
                      <Input
                        id="cardNumber"
                        placeholder="Card Number (16 digits)"
                      />
                      <Input id="cardName" placeholder="Cardholder Name" />
                      <Input id="expiry" placeholder="MM/YY" />
                      <Input id="cvv" placeholder="CVV" type="password" />
                    </>
                  )}
                  {payType === "UPI" && (
                    <Input
                      id="upi"
                      placeholder="Enter your UPI ID (name@bank)"
                    />
                  )}
                </>
              )}

              {!otpSent ? (
                <Button onClick={handlePayment}>
                  {method === "COD" ? "Place COD Order" : "Proceed to Pay"}
                </Button>
              ) : (
                <>
                  <Input
                    placeholder="Enter 4-digit OTP"
                    value={enteredOtp}
                    onChange={(e) => setEnteredOtp(e.target.value)}
                    maxLength={4}
                  />
                  <Button onClick={verifyOtp}>Verify OTP</Button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </MainSection>

      <Sidebar>
        <h3>🧾 Order Summary</h3>
        {cart.map((item) => (
          <div key={item.id} style={{ margin: "0.5rem 0" }}>
            <strong>{item.name}</strong> × {item.quantity}
            <p>₹{item.price * item.quantity}</p>
          </div>
        ))}
        <BillDetails>
          <hr />
          <p>Subtotal: ₹{total.toFixed(2)}</p>
          <p>Tax (5% GST): ₹{tax.toFixed(2)}</p>
          <p>Delivery: ₹{delivery.toFixed(2)}</p>
          <hr />
          <strong>Total: ₹{grandTotal.toFixed(2)}</strong>
        </BillDetails>
      </Sidebar>
    </Container>
  );
}

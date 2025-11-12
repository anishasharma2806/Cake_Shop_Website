import React, { useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import { useLocation, useParams } from "react-router-dom";

const TrackerContainer = styled.div`
  padding: 3rem 2rem;
  max-width: 960px;
  margin: 2rem auto;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
`;

const StepContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin: 2.5rem auto 1rem;
  max-width: 760px;
  position: relative;
  padding-top: 2rem;

  &::before {
    content: "";
    position: absolute;
    top: 2.2rem;
    left: 5%;
    width: 90%;
    height: 4px;
    background: #ddd;
    z-index: 0;
  }
`;

const StepWrap = styled.div`
  flex: 1;
  text-align: center;
  position: relative;
  &:not(:last-child)::after {
    content: "";
    position: absolute;
    top: 2.2rem;
    left: 50%;
    width: 100%;
    height: 4px;
    transform: translateX(50%);
    background: ${({ $active }) => ($active ? "#f8b400" : "#ddd")};
    z-index: -1;
  }
`;

const Step = styled.div`
  position: relative;
  z-index: 1;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: ${({ $active }) => ($active ? "#f8b400" : "#ddd")};
  color: ${({ $active }) => ($active ? "#fff" : "#555")};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  box-shadow: ${({ $active }) =>
    $active ? "0 4px 10px rgba(248,180,0,0.5)" : "none"};
`;

const StepLabel = styled.p`
  margin-top: 0.5rem;
  font-weight: 600;
  color: ${({ $active }) => ($active ? "#f8b400" : "#777")};
`;

const StepTime = styled.p`
  margin-top: 0.15rem;
  font-size: 0.8rem;
  color: #666;
`;

const ProductList = styled.div`
  margin-top: 1rem;
`;

const ProductRow = styled.div`
  display: grid;
  grid-template-columns: 90px 1fr auto;
  gap: 1rem;
  align-items: center;
  padding: 0.8rem;
  border: 1px solid #eee;
  border-radius: 8px;
  margin-bottom: 0.75rem;
  background: #fafafa;

  img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: 8px;
    background: #fff;
  }
`;

const Bill = styled.div`
  margin-top: 1rem;
  line-height: 1.6;
  p {
    margin: 0.15rem 0;
  }
`;

const RatingSection = styled.div`
  margin-top: 2rem;
  border-top: 1px solid #eee;
  padding-top: 1rem;
`;

const Star = styled.span`
  font-size: 1.8rem;
  cursor: pointer;
  color: ${({ filled }) => (filled ? "#FFD700" : "#ccc")};
`;

const Button = styled.button`
  background: #f8b400;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.75rem 1.1rem;
  font-weight: 700;
  cursor: pointer;
  margin-top: 0.75rem;
  &:hover {
    background: #e0a800;
  }
`;

const Placeholder =
  "https://upload.wikimedia.org/wikipedia/commons/a/ac/No_image_available.svg";

const steps = [
  "Order Placed",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

function computeStepIndex(orderDateStr) {
  if (!orderDateStr) return 0;
  const placed = new Date(orderDateStr).getTime();
  const diff30 = Math.floor((Date.now() - placed) / (30 * 60 * 1000));
  return Math.min(diff30, steps.length - 1);
}

export default function OrderTracking() {
  const { state: orderState } = useLocation();
  const { id } = useParams();

  const [order, setOrder] = useState(orderState || null);
  const [activeStep, setActiveStep] = useState(0);
  const [ratings, setRatings] = useState({});
  const [feedbacks, setFeedbacks] = useState({});

  // Load from localStorage if opened directly
  useEffect(() => {
    if (!orderState) {
      const saved = JSON.parse(localStorage.getItem("orders")) || [];
      const found = saved.find((o) => o.id.toString() === id);
      setOrder(found || null);
    }
  }, [orderState, id]);

  // Auto-progress tracking
  useEffect(() => {
    if (!order) return;
    const updateStep = () => setActiveStep(computeStepIndex(order.date));
    updateStep();
    const interval = setInterval(updateStep, 60 * 1000);
    return () => clearInterval(interval);
  }, [order]);

  const times = useMemo(() => {
    if (!order?.date) return Array(steps.length).fill("");
    const base = new Date(order.date).getTime();
    return steps.map((_, i) =>
      new Date(base + i * 30 * 60 * 1000).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    );
  }, [order]);

  if (!order) {
    return (
      <TrackerContainer>
        <h2>Order not found</h2>
        <p>Return to your order history and select a valid order.</p>
      </TrackerContainer>
    );
  }

  // Normalize and calculate totals
  const items = Array.isArray(order.items)
    ? order.items
    : Object.values(order.items || {});

  const subtotal = items.reduce(
    (sum, it) => sum + (+it.price || 0) * (it.quantity || 1),
    0
  );
  const tax = +(subtotal * 0.05).toFixed(2);
  const delivery = subtotal < 500 ? 40 : 0;
  const grandTotal = +(subtotal + tax + delivery).toFixed(2);

  // ✅ Download Invoice
  const downloadInvoice = async () => {
    try {
      const { jsPDF } = await import("jspdf");
      await import("jspdf-autotable");

      const doc = new jsPDF();

      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.text("ShopEase Online Store", 14, 18);
      doc.setFontSize(10);
      doc.text(
        "123 Market Street, Indore, MP | support@shopease.in | +91 99999 99999",
        14,
        24
      );

      doc.setFontSize(14);
      doc.text("Order Invoice", 160, 18, { align: "right" });

      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      doc.text(`Order ID: ${order.id}`, 14, 38);
      doc.text(`Date: ${order.date}`, 14, 45);
      doc.text(`Payment Mode: ${order.paymentMode}`, 14, 52);

      const a = order.address || {};
      doc.text("Billing Address:", 14, 64);
      doc.text(`${a.name || ""}`, 14, 70);
      doc.text(`${a.address || ""}, ${a.city || ""}`, 14, 76);
      doc.text(`${a.state || ""} - ${a.pincode || ""}`, 14, 82);
      if (a.phone) doc.text(`Phone: ${a.phone}`, 14, 88);

      const body = items.map((it) => [
        it.id ?? "-",
        it.name ?? "-",
        it.quantity ?? 1,
        `₹${(+it.price || 0).toFixed(2)}`,
        `₹${((+it.price || 0) * (it.quantity || 1)).toFixed(2)}`,
      ]);

      doc.autoTable({
        startY: 100,
        head: [
          ["Product ID", "Product Name", "Qty", "Unit Price", "Line Total"],
        ],
        body,
        styles: { fontSize: 10 },
      });

      const y = doc.lastAutoTable.finalY + 10;
      doc.text(`Subtotal: ₹${subtotal.toFixed(2)}`, 14, y);
      doc.text(`GST (5%): ₹${tax.toFixed(2)}`, 14, y + 7);
      doc.text(`Delivery: ₹${delivery.toFixed(2)}`, 14, y + 14);
      doc.setFont("helvetica", "bold");
      doc.text(`Grand Total: ₹${grandTotal.toFixed(2)}`, 14, y + 24);
      doc.setFont("helvetica", "normal");
      doc.text("Thank you for shopping with ShopEase!", 14, y + 36);

      doc.save(`Invoice_${order.id}.pdf`);
    } catch (err) {
      console.error("Invoice generation failed:", err);
      alert("Failed to generate invoice. See console for details.");
    }
  };

  // ✅ Product Rating per product
  const submitFeedback = (id) => {
    const rating = ratings[id] || 0;
    const feedback = feedbacks[id] || "";

    if (feedback.trim() && rating === 0) {
      alert("Please rate the product before leaving feedback.");
      return;
    }

    const saved = JSON.parse(localStorage.getItem("orders")) || [];
    const updated = saved.map((o) =>
      o.id === order.id
        ? {
            ...o,
            items: o.items.map((it) =>
              it.id === id ? { ...it, rating, feedback } : it
            ),
          }
        : o
    );
    localStorage.setItem("orders", JSON.stringify(updated));
    alert("Feedback saved!");
  };

  return (
    <TrackerContainer>
      <h2>Order Tracking</h2>
      <p>
        <strong>Order ID:</strong> {order.id}
      </p>
      <p>
        <strong>Date:</strong> {order.date}
      </p>
      <p>
        <strong>Payment:</strong> {order.paymentMode}
      </p>

      <StepContainer>
        {steps.map((label, i) => (
          <StepWrap key={label} $active={i <= activeStep}>
            <Step $active={i <= activeStep}>{i + 1}</Step>
            <StepLabel $active={i <= activeStep}>{label}</StepLabel>
            {i <= activeStep && <StepTime>{times[i]}</StepTime>}
          </StepWrap>
        ))}
      </StepContainer>

      <p style={{ fontSize: "1.05rem", color: "#444" }}>
        <strong>Current Status:</strong> {steps[activeStep]}
      </p>

      <Button onClick={downloadInvoice}>📄 Download Invoice</Button>

      <h3 style={{ marginTop: "1.4rem" }}>Ordered Products</h3>
      <ProductList>
        {items.map((it) => (
          <ProductRow key={it.id}>
            <img src={it.image || Placeholder} alt={it.name || "Product"} />
            <div>
              <p>
                <strong>ID:</strong> {it.id}
              </p>
              <p>
                <strong>Name:</strong> {it.name}
              </p>
              <p>
                <strong>Qty:</strong> {it.quantity}
              </p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p>
                <strong>Price:</strong> ₹{(+it.price).toFixed(2)}
              </p>
              <p>
                <strong>Total:</strong> ₹
                {((+it.price || 0) * (it.quantity || 1)).toFixed(2)}
              </p>
            </div>
          </ProductRow>
        ))}
      </ProductList>

      <h3>Detailed Bill</h3>
      <Bill>
        <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
        <p>GST (5%): ₹{tax.toFixed(2)}</p>
        <p>Delivery: ₹{delivery.toFixed(2)}</p>
        <p style={{ fontWeight: 800 }}>Grand Total: ₹{grandTotal.toFixed(2)}</p>
      </Bill>

      <h3>Delivery Address</h3>
      <p>
        <strong>Name:</strong> {order.address?.name}
        <br />
        <strong>Address:</strong> {order.address?.address},{" "}
        {order.address?.city}
        <br />
        <strong>State:</strong> {order.address?.state} &nbsp;
        <strong>Pincode:</strong> {order.address?.pincode}
        <br />
        <strong>Phone:</strong> {order.address?.phone}
      </p>

      {steps[activeStep] === "Delivered" && (
        <RatingSection>
          <h3>Rate & Review Each Product</h3>
          {items.map((it) => (
            <div key={it.id} style={{ marginBottom: "1.5rem" }}>
              <p>
                <strong>{it.name}</strong>
              </p>
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  filled={n <= (ratings[it.id] || 0)}
                  onClick={() => setRatings({ ...ratings, [it.id]: n })}
                >
                  ★
                </Star>
              ))}
              <textarea
                placeholder="Write feedback (optional)"
                value={feedbacks[it.id] || ""}
                onChange={(e) =>
                  setFeedbacks({ ...feedbacks, [it.id]: e.target.value })
                }
                style={{
                  width: "100%",
                  height: 80,
                  marginTop: 8,
                  borderRadius: 8,
                  border: "1px solid #ddd",
                  padding: 8,
                }}
              />
              <Button onClick={() => submitFeedback(it.id)}>Submit</Button>
            </div>
          ))}
        </RatingSection>
      )}
    </TrackerContainer>
  );
}

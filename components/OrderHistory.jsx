// ✅ src/components/OrderHistory.jsx
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import "jspdf-autotable";

const Container = styled.div`
  padding: 2rem;
  max-width: 960px;
  margin: 0 auto;
`;

const Card = styled.div`
  background: #fff;
  margin-bottom: 1.25rem;
  padding: 1.25rem;
  border-radius: 12px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
`;

const Buttons = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-top: 1rem;
`;

const Button = styled.button`
  background: #f8b400;
  color: #fff;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  padding: 0.65rem 1rem;
  cursor: pointer;
  &:hover {
    background: #e0a800;
  }
`;

const StatusChip = styled.span`
  background: ${({ status }) =>
    status === "Delivered"
      ? "#4CAF50"
      : status === "Out for Delivery"
      ? "#FFA000"
      : status === "Shipped"
      ? "#2196F3"
      : "#999"};
  color: #fff;
  padding: 0.4rem 0.8rem;
  border-radius: 999px;
  font-weight: 600;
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

function computeStatus(orderDate) {
  if (!orderDate) return steps[0];
  const placed = new Date(orderDate).getTime();
  const diff30 = Math.floor((Date.now() - placed) / (30 * 60 * 1000));
  return steps[Math.min(diff30, steps.length - 1)];
}

function generateInvoice(order) {
  const doc = new jsPDF();

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("ShopEase - Order Invoice", 14, 18);
  doc.setFontSize(10);
  doc.text(`Order ID: ${order.id}`, 14, 26);
  doc.text(`Date: ${order.date}`, 14, 31);
  doc.text(`Payment Mode: ${order.paymentMode}`, 14, 36);

  const addr = order.address || {};
  doc.text("Billing Address:", 14, 45);
  doc.text(
    `${addr.name || ""}, ${addr.address || ""}, ${addr.city || ""}, ${
      addr.state || ""
    } - ${addr.pincode || ""}`,
    14,
    50
  );

  const items = order.items || [];
  const rows = items.map((it) => [
    it.id,
    it.name,
    it.quantity,
    `₹${it.price}`,
    `₹${(it.price * it.quantity).toFixed(2)}`,
  ]);

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const gst = +(subtotal * 0.05).toFixed(2);
  const delivery = subtotal < 500 ? 40 : 0;
  const total = subtotal + gst + delivery;

  doc.autoTable({
    startY: 60,
    head: [["Product ID", "Product Name", "Qty", "Price", "Total"]],
    body: rows,
  });

  const y = doc.lastAutoTable.finalY + 10;
  doc.text(`Subtotal: ₹${subtotal.toFixed(2)}`, 14, y);
  doc.text(`GST (5%): ₹${gst.toFixed(2)}`, 14, y + 7);
  doc.text(`Delivery: ₹${delivery.toFixed(2)}`, 14, y + 14);
  doc.text(`Grand Total: ₹${total.toFixed(2)}`, 14, y + 24);

  doc.save(`Invoice_${order.id}.pdf`);
}

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(stored.reverse());
  }, []);

  return (
    <Container>
      <h2>📦 Your Orders</h2>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((order) => {
          const status = computeStatus(order.date);
          const first = order.items?.[0];
          return (
            <Card key={order.id}>
              <Header>
                <p>
                  <strong>Order ID:</strong> {order.id}
                </p>
                <p>
                  <strong>Date & Time:</strong> {order.date}
                </p>
                <StatusChip status={status}>{status}</StatusChip>
              </Header>

              <Buttons>
                <Button
                  onClick={() =>
                    navigate(`/order-tracking/${order.id}`, { state: order })
                  }
                >
                  Track Order
                </Button>
                <Button onClick={() => generateInvoice(order)}>
                  Download Invoice
                </Button>
              </Buttons>
            </Card>
          );
        })
      )}
    </Container>
  );
}

import jsPDF from "jspdf";
import "jspdf-autotable";

export default function generateInvoice(order) {
  if (!order) return;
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
  doc.text(`${a.name}`, 14, 70);
  doc.text(`${a.address}, ${a.city}`, 14, 76);
  doc.text(`${a.state} - ${a.pincode}`, 14, 82);
  if (a.phone) doc.text(`Phone: ${a.phone}`, 14, 88);

  const rows = (order.items || []).map((it) => [
    it.id ?? "-",
    it.name ?? "-",
    it.quantity ?? 1,
    `₹${Number(it.price).toFixed(2)}`,
    `₹${Number(it.price * it.quantity).toFixed(2)}`,
  ]);

  doc.autoTable({
    startY: 100,
    head: [["Product ID", "Product Name", "Qty", "Unit Price", "Line Total"]],
    body: rows,
    styles: { fontSize: 10 },
  });

  const subtotal = (order.items || []).reduce(
    (s, i) => s + i.price * i.quantity,
    0
  );
  const tax = +(subtotal * 0.05).toFixed(2);
  const delivery = subtotal < 500 ? 40 : 0;
  const grandTotal = +(subtotal + tax + delivery).toFixed(2);
  const y = doc.lastAutoTable.finalY + 10;

  doc.text(`Subtotal: ₹${subtotal.toFixed(2)}`, 14, y);
  doc.text(`GST (5%): ₹${tax.toFixed(2)}`, 14, y + 7);
  doc.text(`Delivery: ₹${delivery.toFixed(2)}`, 14, y + 14);
  doc.setFont("helvetica", "bold");
  doc.text(`Grand Total: ₹${grandTotal.toFixed(2)}`, 14, y + 24);

  doc.setFont("helvetica", "normal");
  doc.text("Thank you for shopping with ShopEase!", 14, y + 36);
  doc.save(`Invoice_${order.id}.pdf`);
}

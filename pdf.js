const logo = new Image();
logo.src = "assets/logo.png";

function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.addImage(logo, "PNG", 15, 10, 25, 25);
  doc.setFontSize(18);
  doc.text("LumenNodes Invoice", 45, 25);

  doc.setFontSize(12);
  doc.text("Invoice ID: " + document.getElementById("invoiceId").innerText, 15, 50);
  doc.text("Customer: " + custName.value, 15, 60);
  doc.text("Total: ₹" + total.innerText, 15, 70);

  doc.save("LumenNodes-Invoice.pdf");
}

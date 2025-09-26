// Toggle Hamburger Menu
function toggleMenu() {
  const nav = document.getElementById('navbar').querySelector('ul');
  nav.classList.toggle('show');
}

// Process Order -> Redirect to Payment
function processOrder(event) {
  event.preventDefault();

  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const pizza = document.getElementById('pizza').value;
  const payment = document.getElementById('payment').value;
  const location = document.getElementById('location').value;

  const orderId = "ORD" + Math.floor(Math.random() * 100000);

  const order = { name, phone, pizza, payment, location, status: "Pending", orderId };

  localStorage.setItem("currentOrder", JSON.stringify(order));

  window.location.href = "payment.html";
}

// Complete Payment
function completePayment() {
  const order = JSON.parse(localStorage.getItem("currentOrder"));
  if (!order) return alert("No order found!");

  alert("Payment successful! Your Order ID is " + order.orderId);

  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  window.location.href = "track.html";
}

// Track Order
function trackOrder() {
  const orderId = document.getElementById('orderIdInput').value.trim();
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const foundOrder = orders.find(o => o.orderId === orderId);

  const result = document.getElementById('trackingResult');
  if (foundOrder) {
    result.innerHTML = `
      <p><strong>Name:</strong> ${foundOrder.name}</p>
      <p><strong>Pizza:</strong> ${foundOrder.pizza}</p>
      <p><strong>Status:</strong> ${foundOrder.status}</p>
    `;
  } else {
    result.innerHTML = `<p style="color:red;">Order not found!</p>`;
  }
}
